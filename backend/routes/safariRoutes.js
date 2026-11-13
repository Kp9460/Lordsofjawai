import express from "express";

import {
  getAllSafaris,
  updateSafariPrice,
} from "../controllers/safariController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public: Get all safari packages
router.get("/", getAllSafaris);

// Admin: Update only safari price
router.patch("/:id/price", protectAdmin, updateSafariPrice);

export default router;