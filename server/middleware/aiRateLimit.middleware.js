import { rateLimit } from "express-rate-limit";

const isDevelopment = () =>
  process.env.NODE_ENV === "development";

export const aiRateLimiter = rateLimit({
  windowMs: 60 * 1000,

  limit: () => isDevelopment() ? 10 : 3,

  standardHeaders: "draft-7",

  legacyHeaders: false,

  keyGenerator: (req) =>
    req.user._id.toString(),

  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      message:
        "Too many AI requests. Please wait a minute.",
    });
  },
});

export const aiDailyLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,

  limit: () => isDevelopment() ? 50 : 15,

  standardHeaders: "draft-7",

  legacyHeaders: false,

  keyGenerator: () => "stylemate-ai-global",

  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      message:
        "Daily AI usage limit reached. You can still add clothing manually.",
    });
  },
});