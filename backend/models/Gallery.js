import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema(
  {
    slot: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
      max: 15,
    },

    image: {
      type: String,
      required: true,
    },

    publicId: {
      type: String,
      required: true,
    },

    title: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Gallery = mongoose.model("Gallery", gallerySchema);

export default Gallery;