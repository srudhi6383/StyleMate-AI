import { recognizeClothing } from "../services/gemini.service.js";

export const analyzeClothing = async (
  req,
  res,
  next
) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a clothing image",
      });
    }

    const clothing = await recognizeClothing(
      req.file.buffer
    );

    return res.status(200).json({
      success: true,
      message: "Clothing analysed successfully",
      clothing,
    });

  } catch (error) {
    next(error);
  }
};