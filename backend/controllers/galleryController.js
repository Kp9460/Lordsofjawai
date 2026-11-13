import Gallery from "../models/Gallery.js";
import cloudinary from "../config/cloudinary.js";
import { fileTypeFromBuffer } from "file-type";

// Cloudinary par image upload karna
const uploadToCloudinary = (buffer, publicId) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "jawai-gallery",
        public_id: publicId,
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );

    stream.end(buffer);
  });
};

// Get all 15 gallery images
export const getGallery = async (req, res) => {
  try {
    const gallery = await Gallery.find()
      .select("slot image title")
      .sort({ slot: 1 })
      .lean();

    res.status(200).json({
      success: true,
      gallery,
    });
  } catch (error) {
    console.error("Get Gallery Error:", error.name || "Error");
    res.status(500).json({
      success: false,
      message: "Failed to load the gallery.",
    });
  }
};

// Replace gallery image
export const replaceGalleryImage = async (req, res) => {
  let uploadedImage;

  try {
    const slot = Number(req.params.slot);

    // Validate slot
    if (!Number.isInteger(slot) || slot < 1 || slot > 15) {
      return res.status(400).json({
        success: false,
        message: "Invalid gallery slot.",
      });
    }

    // Check image
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image.",
      });
    }

    // Verify actual file content
    const fileType = await fileTypeFromBuffer(req.file.buffer);

    const allowedTypes = ["image/jpeg", "image/webp"];

    if (!allowedTypes.includes(fileType?.mime)) {
      return res.status(400).json({
        success: false,
        message: "Only valid JPG and WebP images are allowed.",
      });
    }

    // Find existing slot
    const galleryImage = await Gallery.findOne({ slot });

    if (!galleryImage) {
      return res.status(404).json({
        success: false,
        message: "Gallery slot not found. Initialize gallery first.",
      });
    }

    const oldPublicId = galleryImage.publicId;

    // Upload new image with a unique public ID
    uploadedImage = await uploadToCloudinary(
      req.file.buffer,
      `slot-${slot}-${Date.now()}`,
    );

    // Update MongoDB
    galleryImage.image = uploadedImage.secure_url;
    galleryImage.publicId = uploadedImage.public_id;

    await galleryImage.save();

    // Delete old image after successful database update
    if (oldPublicId) {
      try {
        await cloudinary.uploader.destroy(oldPublicId);
      } catch (deleteError) {
        console.error("Old image deletion failed:", deleteError.message);
      }
    }

    res.status(200).json({
      success: true,
      message: "Gallery image replaced successfully!",
      gallery: {
        slot: galleryImage.slot,
        image: galleryImage.image,
        title: galleryImage.title,
      },
    });
  } catch (error) {
    // If upload succeeded but database update failed,
    // delete the newly uploaded image.
    if (uploadedImage?.public_id) {
      try {
        await cloudinary.uploader.destroy(uploadedImage.public_id);
      } catch (cleanupError) {
        console.error("Cloudinary cleanup failed:", cleanupError.name || "Error");
      }
    }

    console.error("Gallery upload failed:", error.name || "Error");
    res.status(500).json({
      success: false,
      message: "Image upload failed. Please try again.",
    });
  }
};
