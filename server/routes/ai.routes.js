import express from "express";
import protect from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js";
import { aiRateLimiter, aiDailyLimiter } from "../middleware/aiRateLimit.middleware.js";
import { analyzeClothing } from "../controllers/ai.controller.js";

const router = express.Router();

router.use(protect);

router.post(
  "/recognize-clothing",
  aiRateLimiter,
  aiDailyLimiter,
  upload.single("image"),
  analyzeClothing
);

export default router;