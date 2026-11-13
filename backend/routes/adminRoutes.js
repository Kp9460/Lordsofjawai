import express from "express";

import { adminLogin } from "../controllers/adminController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";
import { adminLoginLimiter } from "../middleware/rateLimits.js";

const router = express.Router();

router.post("/login", adminLoginLimiter, adminLogin);

router.get("/profile", protectAdmin, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Admin authenticated successfully!",
    admin: {
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
    },
  });
});

export default router;
