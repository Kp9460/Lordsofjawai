import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

const JWT_ISSUER = "lords-of-jawai-api";
const JWT_AUDIENCE = "lords-of-jawai-admin";

export const protectAdmin = async (req, res, next) => {
  try {
    // Request se authorization header lena
    const authHeader = req.headers.authorization;

    // Token check karna
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Please login first.",
      });
    }

    // Bearer ke baad wala token nikalna
    const [scheme, token, ...extraParts] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token || extraParts.length > 0) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Please login first.",
      });
    }

    // Token verify karna
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });

    // Database mein admin check karna
    const admin = await Admin.findById(decoded.id);

    if (!admin || admin.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "You are not authorized.",
      });
    }

    // Admin details request ke saath attach karna
    req.admin = admin;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};
