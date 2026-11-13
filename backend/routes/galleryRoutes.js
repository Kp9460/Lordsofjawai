import express from "express";

import {
  getGallery,
  replaceGalleryImage,
} from "../controllers/galleryController.js";

import upload from "../middleware/galleryUpload.js";
import { protectAdmin } from "../middleware/authMiddleware.js";
import { galleryUploadLimiter } from "../middleware/rateLimits.js";

const router = express.Router();

// Public API - Get all gallery images
router.get("/", getGallery);

// Protected API - Replace gallery image
router.patch(
  "/:slot",
  protectAdmin,
  galleryUploadLimiter,
  upload.single("image"),
  replaceGalleryImage
);

export default router;
