import Admin from "../models/Admin.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_ISSUER = "lords-of-jawai-api";
const JWT_AUDIENCE = "lords-of-jawai-admin";
const DUMMY_ADMIN_PASSWORD_HASH = bcrypt.hashSync("dummy-password-for-login-timing-only", 12);

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== "string"
      || typeof password !== "string"
      || !email.trim()
      || !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    if (email.trim().length > 254 || Buffer.byteLength(password, "utf8") > 72) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    const isPasswordValid = await bcrypt.compare(
      password,
      admin?.password || DUMMY_ADMIN_PASSWORD_HASH
    );

    if (!admin || !isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET,
      {
        algorithm: "HS256",
        expiresIn: "1d",
        issuer: JWT_ISSUER,
        audience: JWT_AUDIENCE,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Admin login successful!",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("Admin Login Error:", error.name || "Error");

    return res.status(500).json({
      success: false,
      message: "Something went wrong.",
    });
  }
};
