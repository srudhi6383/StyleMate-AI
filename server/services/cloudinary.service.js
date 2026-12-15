import sharp from "sharp";
import cloudinary from "../config/cloudinary.js";

export const uploadImage = async (
  buffer,
  userId
) => {
  let optimizedImage;

  try {
    const image = sharp(buffer, {
      limitInputPixels: 25_000_000,
    });

    const metadata = await image.metadata();

    if (
      !["jpeg", "png", "webp"].includes(
        metadata.format
      )
    ) {
      throw new Error("Unsupported image format");
    }

    optimizedImage = await image
      .rotate()
      .resize({
        width: 1200,
        height: 1600,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({
        quality: 85,
      })
      .toBuffer();

  } catch {
    const error = new Error(
      "Invalid or unsupported image"
    );

    error.statusCode = 400;

    throw error;
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `stylemate-ai/wardrobe/${userId}`,
        resource_type: "image",
      },

      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    stream.end(optimizedImage);
  });
};

export const deleteImage = async (publicId) => {
  if (!publicId) return;

  return cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
    invalidate: true,
  });
};