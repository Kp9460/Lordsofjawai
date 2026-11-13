import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

import connectDB from "../config/db.js";
import cloudinary from "../config/cloudinary.js";
import Gallery from "../models/Gallery.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 15 Default Gallery Images
const images = [
  { slot: 1, name: "bear", format: "webp", title: "Wildlife of Jawai" },
  { slot: 2, name: "birds", format: "webp", title: "Birds of Jawai" },
  { slot: 3, name: "culture", format: "webp", title: "Local Culture" },
  { slot: 4, name: "goats", format: "webp", title: "Life in Jawai" },
  { slot: 5, name: "golden-sunset", format: "webp", title: "Golden Sunset" },
  {
    slot: 6,
    name: "granite-hills",
    format: "webp",
    title: "Ancient Granite Hills",
  },
  { slot: 7, name: "jawai1", format: "webp", title: "Discover Jawai" },
  { slot: 8, name: "jawai2", format: "webp", title: "Jawai Wilderness" },
  { slot: 9, name: "jawai-dam", format: "webp", title: "Jawai Dam" },
  {
    slot: 10,
    name: "jawai-landscape",
    format: "webp",
    title: "Jawai Landscape",
  },
  { slot: 11, name: "leopard", format: "webp", title: "The Elusive Leopard" },
  {
    slot: 12,
    name: "leopard-rocks",
    format: "webp",
    title: "Leopard on the Rocks",
  },
  { slot: 13, name: "monkeys", format: "webp", title: "Wildlife Encounters" },
  {
    slot: 14,
    name: "safari-jeep",
    format: "webp",
    title: "Into the Wilderness",
  },
  {
    slot: 15,
    name: "wildlife-nature",
    format: "webp",
    title: "Life in the Wild",
  },
];

const seedGallery = async () => {
  try {
    await connectDB();

    for (const item of images) {
      // Check if slot already exists
      const existingImage = await Gallery.findOne({
        slot: item.slot,
      });

      if (existingImage) {
        console.log(`Slot ${item.slot} already exists. Skipping.`);
        continue;
      }

      const imagePath = path.join(
        __dirname,
        "../../public/images/gallery",
        `${item.name}.${item.format}`,
      );

      // Check image exists
      if (!fs.existsSync(imagePath)) {
        throw new Error(`Image not found: ${item.name}.${item.format}`);
      }

      // Check image size (maximum 2 MB)
      const stats = fs.statSync(imagePath);

      if (stats.size > 2 * 1024 * 1024) {
        throw new Error(`${item.name}.${item.format} exceeds 2 MB limit`);
      }

      // Upload to Cloudinary
      const result = await cloudinary.uploader.upload(imagePath, {
        folder: "jawai-gallery",
        public_id: item.name,
        resource_type: "image",
      });

      // Save image details in MongoDB
      await Gallery.create({
        slot: item.slot,
        image: result.secure_url,
        publicId: result.public_id,
        title: item.title,
      });

      console.log(`Slot ${item.slot} uploaded successfully.`);
    }

    console.log("Gallery initialization completed!");
  } catch (error) {
    console.error("Gallery initialization failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedGallery();
