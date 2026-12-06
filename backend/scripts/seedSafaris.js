import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Safari from "../models/safari.js";

dotenv.config();

const safaris = [
  {
    name: "Sunrise Safari",
    description:
      "Witness Jawai awakening as the first rays of sunlight illuminate the ancient granite hills.",
    price: 4000,
    duration: "3-4 Hours",
    image: "/images/sunrise-safari.webp",
  },
  {
    name: "Sunset Safari",
    description:
      "Explore the wilderness during golden hour and discover the natural beauty of Jawai.",
    price: 4000,
    duration: "3-4 Hours",
    image: "/images/sunset-safari.webp",
  },
  {
    name: "Full Day Safari",
    description:
      "Spend more time discovering Jawai's dramatic landscapes, wildlife and local culture.",
    price: 11500,
    duration: "Full Day",
    image: "/images/full-day-safari.webp",
  },
  {
    name: "Birds & Temple Safari",
    description:
      "Explore Jawai's birdlife and visit local temples amid its striking granite landscapes.",
    price: 0,
    duration: "By Arrangement",
    image: "/images/gallery/birds.webp",
  },
  {
    name: "Village Culture Safari",
    description:
      "Experience the traditions, village life and rural landscapes of Jawai.",
    price: 0,
    duration: "By Arrangement",
    image: "/images/gallery/culture.webp",
  },
];

const seedSafaris = async () => {
  try {
    await connectDB();

    for (const safari of safaris) {
      const existingSafari = await Safari.findOne({ name: safari.name });

      if (existingSafari) {
        console.log(`${safari.name} already exists. Skipping.`);
        continue;
      }

      await Safari.create(safari);
    }

    console.log("Safari packages added successfully!");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedSafaris();
