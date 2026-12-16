import { z } from "zod";
import {
  CATEGORIES,
  SUBCATEGORIES,
  WARDROBE_COLORS,
  PATTERNS,
  MATERIALS,
  OCCASIONS,
  SEASONS,
} from "../constants/wardrobeOptions.js";

const validClothingSchema = z.object({
  isClothing: z.literal(true),
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(500),
  category: z.enum(CATEGORIES),
  subcategory: z.string(),
  colors: z
    .array(z.enum(WARDROBE_COLORS))
    .min(1)
    .max(5),
  pattern: z.enum(PATTERNS),
  material: z.enum(MATERIALS),
  occasions: z.array(z.enum(OCCASIONS)),
  seasons: z.array(z.enum(SEASONS)),
  brand: z.string().trim().max(100),
});

const invalidClothingSchema = z.object({
  isClothing: z.literal(false),
});

const recognitionSchema = z.discriminatedUnion(
  "isClothing",
  [
    validClothingSchema,
    invalidClothingSchema,
  ]
);

export const validateRecognition = (data) => {
  const result = recognitionSchema.safeParse(data);

  if (!result.success) {
    const error = new Error(
      "AI returned invalid clothing details. Please try again."
    );

    error.statusCode = 502;
    throw error;
  }

  const clothing = result.data;

  if (!clothing.isClothing) {
    const error = new Error(
      "Please upload a clear photograph of one clothing item."
    );

    error.statusCode = 422;
    throw error;
  }

  if (
    !SUBCATEGORIES[clothing.category]?.includes(
      clothing.subcategory
    )
  ) {
    const error = new Error(
      "AI returned an invalid clothing category."
    );

    error.statusCode = 502;
    throw error;
  }

  return {
    name: clothing.name,
    description: clothing.description,
    category: clothing.category,
    subcategory: clothing.subcategory,
    colors: [...new Set(clothing.colors)],
    pattern: clothing.pattern,
    material: clothing.material,
    occasions: [...new Set(clothing.occasions)],
    seasons: clothing.seasons.includes("All seasons")
      ? ["All seasons"]
      : [...new Set(clothing.seasons)],
    brand: clothing.brand,
  };
};