import { GoogleGenAI } from "@google/genai";

let client;

export const getGeminiClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    const error = new Error(
      "AI service is not configured"
    );

    error.statusCode = 503;
    throw error;
  }

  if (!client) {
    client = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }

  return client;
};

export const getGeminiModel = () =>
  process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";