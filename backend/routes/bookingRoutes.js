import express from "express";

import {
  createBooking,
  getAllBookings,
  getSingleBooking,
  updateBookingStatus,
  deleteBooking,
} from "../controllers/bookingController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";
import { bookingLimiter } from "../middleware/rateLimits.js";

const router = express.Router();

// Public route: Anyone can create a booking
router.post("/", bookingLimiter, createBooking);

// Protected route: Only admin can see all bookings
router.get("/", protectAdmin, getAllBookings);
router.get("/:id", protectAdmin, getSingleBooking);
router.patch("/:id/status", protectAdmin, updateBookingStatus);
router.delete("/:id", protectAdmin, deleteBooking);

export default router;
