import sharp from "sharp";

import {
  getGeminiClient,
  getGeminiModel,
} from "../config/gemini.js";

import { clothingRecognitionPrompt } from "../prompts/clothingRecognition.prompt.js";

import {
  validateRecognition,
} from "../validators/ai.validator.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const optimizeImage = async (buffer) => {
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
      throw new Error("Unsupported image");
    }

    return await image
      .rotate()
      .resize({
        width: 1024,
        height: 1024,
        fit: "inside",
        withoutEnlargement: true,
      })
      .flatten({
        background: "#FFFFFF",
      })
      .jpeg({
        quality: 85,
      })
      .toBuffer();

  } catch {
    throw createError(
      "Invalid or unsupported image",
      400
    );
  }
};

export const recognizeClothing = async (buffer) => {
  const optimizedImage = await optimizeImage(buffer);

  const ai = getGeminiClient();

  let response;

  try {
    response = await ai.models.generateContent({
      model: getGeminiModel(),

      contents: [
        {
          role: "user",
          parts: [
            {
              text: clothingRecognitionPrompt,
            },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: optimizedImage.toString("base64"),
              },
            },
          ],
        },
      ],

      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
        maxOutputTokens: 2048,
        httpOptions: {
          timeout: 30000,
        },
      },
    });

  } catch (error) {
    const status = Number(
      error.status || error.statusCode
    );

    console.error("Gemini request failed:", {
      model: getGeminiModel(),
      status,
      name: error.name,
    });

    if (status === 429) {
      throw createError(
        "AI usage limit reached. Please try again later.",
        429
      );
    }

    if (status === 503) {
      throw createError(
        "Gemini AI is temporarily overloaded. Please try again in a minute.",
        503
      );
    }

    if ([401, 403, 404].includes(status)) {
      throw createError(
        "AI service configuration error. Check the API key and model availability.",
        503
      );
    }

    if (status === 400) {
      throw createError(
        "Gemini rejected the AI recognition request.",
        502
      );
    }

    throw createError(
      "AI recognition is temporarily unavailable.",
      502
    );
  }

  if (!response.text) {
    throw createError(
      "AI could not analyse this image.",
      502
    );
  }

  let parsedData;

  try {
    parsedData = JSON.parse(response.text);

  } catch {
    throw createError(
      "AI returned an invalid response.",
      502
    );
  }

  if (process.env.NODE_ENV === "development") {
    console.log(
      "Gemini recognition response:",
      JSON.stringify(parsedData, null, 2)
    );
  }


  return validateRecognition(parsedData);
};