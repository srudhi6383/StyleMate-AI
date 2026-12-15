import express from "express";

import protect from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js";

import {
  createItem,
  getItems,
  getItem,
  updateItem,
  deleteItem,
  toggleFavorite,
  markAsWorn,
  getStats,
} from "../controllers/wardrobe.controller.js";

const router = express.Router();

router.use(protect);

router.get("/stats", getStats);

router
  .route("/")
  .get(getItems)
  .post(upload.single("image"), createItem);

router
  .route("/:id")
  .get(getItem)
  .patch(upload.single("image"), updateItem)
  .delete(deleteItem);

router.patch("/:id/favorite", toggleFavorite);

router.post("/:id/wear", markAsWorn);

export default router;