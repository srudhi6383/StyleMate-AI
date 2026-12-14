import User from "../models/user.model.js";

import {
  STYLES,
  COLORS,
  CLOTHING_TYPES,
  STYLING_GOALS,
} from "../constants/styleOptions.js";

const formatUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  preferences: user.preferences,
  isOnboarded: user.isOnboarded,
  createdAt: user.createdAt,
});

const isValidSelection = (values, allowedValues) =>
  Array.isArray(values) &&
  values.length > 0 &&
  values.length <= allowedValues.length &&
  values.every(
    (value) =>
      typeof value === "string" &&
      allowedValues.includes(value)
  );

// GET USER PROFILE
export const getProfile = (req, res) => {
  return res.status(200).json({
    success: true,
    user: formatUser(req.user),
  });
};

// UPDATE USER PROFILE
export const updateProfile = async (req, res, next) => {
  try {
    const { name } = req.body;

    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.trim().length > 50
    ) {
      return res.status(400).json({
        success: false,
        message: "Name must contain 2 to 50 characters",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          name: name.trim(),
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: formatUser(user),
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE STYLE PREFERENCES
export const updatePreferences = async (
  req,
  res,
  next
) => {
  try {
    const {
      styles,
      favoriteColors,
      clothingPreferences,
      stylingGoals,
    } = req.body;

    if (
      !isValidSelection(styles, STYLES) ||
      !isValidSelection(favoriteColors, COLORS) ||
      !isValidSelection(
        clothingPreferences,
        CLOTHING_TYPES
      ) ||
      !isValidSelection(stylingGoals, STYLING_GOALS)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please select valid preferences for every category",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          preferences: {
            styles: [...new Set(styles)],
            favoriteColors: [
              ...new Set(favoriteColors),
            ],
            clothingPreferences: [
              ...new Set(clothingPreferences),
            ],
            stylingGoals: [...new Set(stylingGoals)],
          },
          isOnboarded: true,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Style preferences saved successfully",
      user: formatUser(user),
    });
  } catch (error) {
    next(error);
  }
};