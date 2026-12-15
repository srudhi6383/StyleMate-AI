import mongoose from "mongoose";

import {
  CATEGORIES,
  SUBCATEGORIES,
  WARDROBE_COLORS,
  PATTERNS,
  OCCASIONS,
  SEASONS,
  MATERIALS,
  TRY_ON_CATEGORIES,
} from "../constants/wardrobeOptions.js";

const wardrobeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    image: {
      url: {
        type: String,
        required: true,
      },

      publicId: {
        type: String,
        required: true,
      },
    },

    category: {
      type: String,
      enum: CATEGORIES,
      required: true,
    },

    subcategory: {
      type: String,
      required: true,

      validate: {
        validator(value) {
          return SUBCATEGORIES[this.category]?.includes(
            value
          );
        },

        message: "Invalid subcategory for this category",
      },
    },

    colors: {
      type: [
        {
          type: String,
          enum: WARDROBE_COLORS,
        },
      ],

      validate: {
        validator: (values) =>
          values.length > 0 && values.length <= 5,

        message: "Select between 1 and 5 colours",
      },

      default: [],
    },

    pattern: {
      type: String,
      enum: PATTERNS,
      default: "Solid",
    },

    material: {
      type: String,
      enum: MATERIALS,
      default: "Unknown",
    },

    occasions: {
      type: [
        {
          type: String,
          enum: OCCASIONS,
        },
      ],

      default: [],
    },

    seasons: {
      type: [
        {
          type: String,
          enum: SEASONS,
        },
      ],

      default: ["All seasons"],
    },

    brand: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },

    isFavorite: {
      type: Boolean,
      default: false,
    },

    timesWorn: {
      type: Number,
      default: 0,
      min: 0,
    },

    lastWornAt: {
      type: Date,
      default: null,
    },

    aiGenerated: {
      type: Boolean,
      default: false,
    },

    tryOnCategory: {
      type: String,
      enum: TRY_ON_CATEGORIES,
      default: "unsupported",
    },
  },
  {
    timestamps: true,
  }
);

wardrobeSchema.index({
  user: 1,
  createdAt: -1,
});

wardrobeSchema.index({
  user: 1,
  category: 1,
});

wardrobeSchema.index({
  user: 1,
  isFavorite: 1,
});

const Wardrobe = mongoose.model(
  "Wardrobe",
  wardrobeSchema
);

export default Wardrobe;