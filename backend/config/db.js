import mongoose from "mongoose";

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is required.");
  }

  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10_000,
      maxPoolSize: 10,
    });
    console.log("MongoDB connected.");
  } catch (error) {
    console.error("MongoDB connection failed:", error.name || "Error");
    throw error;
  }
};

export default connectDB;
