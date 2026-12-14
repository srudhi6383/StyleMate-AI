import express from "express";

import protect from "../middleware/auth.middleware.js";

import {
  getProfile,
  updateProfile,
  updatePreferences,
} from "../controllers/user.controller.js";

const router = express.Router();

router.use(protect);

router.get("/profile", getProfile);
router.patch("/profile", updateProfile);
router.put("/preferences", updatePreferences);

export default router;