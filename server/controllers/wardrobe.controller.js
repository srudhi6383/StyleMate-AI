import mongoose from "mongoose";

import Wardrobe from "../models/wardrobe.model.js";

import {
  uploadImage,
  deleteImage,
} from "../services/cloudinary.service.js";

import {
  CATEGORIES,
  SUBCATEGORIES,
} from "../constants/wardrobeOptions.js";

// Helper functions

const badRequest = (message) => {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
};

const parseArray = (value) => {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch {
      // Invalid JSON handled below
    }
  }

  throw badRequest("Invalid array format");
};

const getTryOnCategory = (category, subcategory) => {
  if (category === "Tops" || category === "Outerwear") {
    return "upper_body";
  }

  if (category === "Bottoms") {
    return "lower_body";
  }

  if (category === "Dresses") {
    return "dresses";
  }

  if (
    category === "Traditional" &&
    subcategory === "Kurti"
  ) {
    return "upper_body";
  }

  return "unsupported";
};

const validateCategory = (category, subcategory) => {
  if (
    !CATEGORIES.includes(category) ||
    !SUBCATEGORIES[category]?.includes(subcategory)
  ) {
    throw badRequest(
      "Invalid category or subcategory"
    );
  }
};

const getItemData = (body) => {
  const data = {};

  const stringFields = [
    "name",
    "description",
    "category",
    "subcategory",
    "pattern",
    "material",
    "brand",
  ];

  for (const field of stringFields) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== "string") {
        throw badRequest(`Invalid ${field}`);
      }

      data[field] = body[field].trim();
    }
  }

  const arrayFields = [
    "colors",
    "occasions",
    "seasons",
  ];

  for (const field of arrayFields) {
    if (body[field] !== undefined) {
      const values = parseArray(body[field]);

      if (
        !values.every(
          (value) => typeof value === "string"
        )
      ) {
        throw badRequest(`Invalid ${field}`);
      }

      data[field] = [...new Set(values)];
    }
  }

  return data;
};

const cleanupImage = async (publicId) => {
  try {
    await deleteImage(publicId);
  } catch (error) {
    console.error(
      "Image cleanup failed:",
      error.message
    );
  }
};

const findOwnedItem = async (req) => {
  if (
    !mongoose.isValidObjectId(req.params.id)
  ) {
    throw badRequest("Invalid clothing ID");
  }

  return Wardrobe.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
};

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");


// CREATE CLOTHING ITEM

export const createItem = async (req, res, next) => {
  let uploadedImage;
  let saved = false;

  try {
    if (!req.file) {
      throw badRequest(
        "Please upload a clothing image"
      );
    }

    const data = getItemData(req.body);

    validateCategory(
      data.category,
      data.subcategory
    );

    const item = new Wardrobe({
      ...data,

      user: req.user._id,

      tryOnCategory: getTryOnCategory(
        data.category,
        data.subcategory
      ),
    });

    // Validate metadata before cloud upload.
    await item.validate([
      "user",
      "name",
      "description",
      "category",
      "subcategory",
      "colors",
      "pattern",
      "material",
      "occasions",
      "seasons",
      "brand",
      "tryOnCategory",
    ]);

    uploadedImage = await uploadImage(
      req.file.buffer,
      req.user._id.toString()
    );

    item.image = uploadedImage;

    await item.save();

    saved = true;

    return res.status(201).json({
      success: true,
      message: "Clothing added successfully",
      item,
    });

  } catch (error) {
    if (uploadedImage && !saved) {
      await cleanupImage(uploadedImage.publicId);
    }

    next(error);
  }
};


// GET ALL CLOTHING ITEMS

export const getItems = async (req, res, next) => {
  try {
    const {
      search,
      category,
      color,
      occasion,
      favorite,
      sort = "newest",
    } = req.query;

    const page = Math.max(
      1,
      parseInt(req.query.page, 10) || 1
    );

    const limit = Math.min(
      50,
      Math.max(
        1,
        parseInt(req.query.limit, 10) || 12
      )
    );

    const filter = {
      user: req.user._id,
    };

    if (
      typeof search === "string" &&
      search.trim()
    ) {
      const regex = new RegExp(
        escapeRegex(search.trim().slice(0, 100)),
        "i"
      );

      filter.$or = [
        { name: regex },
        { description: regex },
        { brand: regex },
        { subcategory: regex },
      ];
    }

    if (
      typeof category === "string" &&
      category !== "All"
    ) {
      filter.category = category;
    }

    if (typeof color === "string" && color) {
      filter.colors = color;
    }

    if (typeof occasion === "string" && occasion) {
      filter.occasions = occasion;
    }

    if (favorite === "true") {
      filter.isFavorite = true;
    }

    const sortOptions = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      nameAsc: { name: 1 },
      nameDesc: { name: -1 },
      mostWorn: { timesWorn: -1 },
    };

    const sortBy =
      typeof sort === "string" &&
      Object.hasOwn(sortOptions, sort)
        ? sortOptions[sort]
        : sortOptions.newest;

    const [items, total] = await Promise.all([
      Wardrobe.find(filter)
        .sort({ ...sortBy, _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Wardrobe.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      items,

      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
      },
    });

  } catch (error) {
    next(error);
  }
};


// GET SINGLE CLOTHING ITEM

export const getItem = async (req, res, next) => {
  try {
    const item = await findOwnedItem(req);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Clothing item not found",
      });
    }

    return res.status(200).json({
      success: true,
      item,
    });

  } catch (error) {
    next(error);
  }
};


// UPDATE CLOTHING ITEM

export const updateItem = async (req, res, next) => {
  let uploadedImage;
  let saved = false;

  try {
    const item = await findOwnedItem(req);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Clothing item not found",
      });
    }

    const data = getItemData(req.body);

    Object.assign(item, data);

    validateCategory(
      item.category,
      item.subcategory
    );

    item.tryOnCategory = getTryOnCategory(
      item.category,
      item.subcategory
    );

    await item.validate();

    const oldPublicId = item.image.publicId;

    if (req.file) {
      uploadedImage = await uploadImage(
        req.file.buffer,
        req.user._id.toString()
      );

      item.image = uploadedImage;

      item.aiGenerated = false;
    }

    await item.save();

    saved = true;

    if (uploadedImage) {
      await cleanupImage(oldPublicId);
    }

    return res.status(200).json({
      success: true,
      message: "Clothing updated successfully",
      item,
    });

  } catch (error) {
    if (uploadedImage && !saved) {
      await cleanupImage(uploadedImage.publicId);
    }

    next(error);
  }
};


// DELETE CLOTHING ITEM

export const deleteItem = async (req, res, next) => {
  try {
    const item = await findOwnedItem(req);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Clothing item not found",
      });
    }

    const publicId = item.image.publicId;

    await item.deleteOne();

    await cleanupImage(publicId);

    return res.status(200).json({
      success: true,
      message: "Clothing deleted successfully",
    });

  } catch (error) {
    next(error);
  }
};


// UPDATE FAVORITE STATUS

export const toggleFavorite = async (
  req,
  res,
  next
) => {
  try {
    const { isFavorite } = req.body;

    if (typeof isFavorite !== "boolean") {
      throw badRequest(
        "isFavorite must be a boolean"
      );
    }

    const item = await findOwnedItem(req);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Clothing item not found",
      });
    }

    item.isFavorite = isFavorite;

    await item.save();

    return res.status(200).json({
      success: true,

      message: isFavorite
        ? "Added to favourites"
        : "Removed from favourites",

      item,
    });

  } catch (error) {
    next(error);
  }
};


// MARK CLOTHING AS WORN

export const markAsWorn = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw badRequest("Invalid clothing ID");
    }

    const item = await Wardrobe.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },

      {
        $inc: {
          timesWorn: 1,
        },

        $set: {
          lastWornAt: new Date(),
        },
      },

      {
        new: true,
        runValidators: true,
      }
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Clothing item not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Wear history updated",
      item,
    });

  } catch (error) {
    next(error);
  }
};


// GET WARDROBE STATISTICS

export const getStats = async (req, res, next) => {
  try {
    const user = req.user._id;

    const [
      totalItems,
      favoriteItems,
      categoryBreakdown,
      recentlyAdded,
    ] = await Promise.all([
      Wardrobe.countDocuments({ user }),

      Wardrobe.countDocuments({
        user,
        isFavorite: true,
      }),

      Wardrobe.aggregate([
        {
          $match: { user },
        },

        {
          $group: {
            _id: "$category",
            count: { $sum: 1 },
          },
        },

        {
          $sort: { count: -1 },
        },
      ]),

      Wardrobe.find({ user })
        .sort({ createdAt: -1 })
        .limit(4)
        .lean(),
    ]);

    return res.status(200).json({
      success: true,

      stats: {
        totalItems,
        favoriteItems,

        categoryBreakdown:
          categoryBreakdown.map((category) => ({
            category: category._id,
            count: category.count,
          })),

        recentlyAdded,
      },
    });

  } catch (error) {
    next(error);
  }
};