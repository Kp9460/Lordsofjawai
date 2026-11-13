import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import Admin from "../models/Admin.js";
import connectDB from "../config/db.js";

const createAdmin = async () => {
  try {
    await connectDB();

    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    const name = process.env.ADMIN_NAME || "Jawai Admin";

    if (
      !email
      || email.length > 254
      || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      || !password
      || password.length < 12
      || Buffer.byteLength(password, "utf8") < 12
      || Buffer.byteLength(password, "utf8") > 72
      || name.trim().length === 0
      || name.trim().length > 80
    ) {
      throw new Error("Invalid admin credentials in .env");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await Admin.findOneAndUpdate(
      { email },
      {
        name,
        email,
        password: hashedPassword,
        role: "admin",
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    console.log("Admin account created/updated successfully!");
    console.log("Admin Email:", admin.email);

  } catch (error) {
    console.error("Admin Creation Error:", error.message);

  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
