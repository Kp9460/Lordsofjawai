import express from "express";
import { createReview, getReviews } from "../controllers/reviewController.js";
import { reviewLimiter } from "../middleware/rateLimits.js";

const router = express.Router();

router.get("/", getReviews);
router.post("/", reviewLimiter, createReview);

export default router;
