import Safari from "../models/safari.js";

// Create Safari
export const createSafari = async (req, res) => {
  try {
    const { name, description, price, duration, image } = req.body;

    if (!name || !description || price === undefined || !duration) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const safari = await Safari.create({
      name,
      description,
      price,
      duration,
      image,
    });

    res.status(201).json({
      success: true,
      message: "Safari created successfully!",
      safari,
    });
  } catch (error) {
    console.error("Create Safari Error:", error.name || "Error");
    res.status(500).json({
      success: false,
      message: "Failed to create safari package.",
    });
  }
};

// Get All Safaris
export const getAllSafaris = async (req, res) => {
  try {
    const safaris = await Safari.find()
      .select("name description price duration image isActive")
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      totalSafaris: safaris.length,
      safaris,
    });
  } catch (error) {
    console.error("Get Safaris Error:", error.name || "Error");
    res.status(500).json({
      success: false,
      message: "Failed to load safari packages.",
    });
  }
};

// Update Safari
export const updateSafari = async (req, res) => {
  try {
    const safari = await Safari.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!safari) {
      return res.status(404).json({
        success: false,
        message: "Safari not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Safari updated successfully!",
      safari,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Safari
export const deleteSafari = async (req, res) => {
  try {
    const safari = await Safari.findByIdAndDelete(req.params.id);

    if (!safari) {
      return res.status(404).json({
        success: false,
        message: "Safari not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Safari deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateSafariPrice = async (req, res) => {
  try {
    const price = req.body?.price;

    if (
      !Number.isSafeInteger(price) ||
      price <= 0 ||
      price > 10_000_000
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid price.",
      });
    }

    const safari = await Safari.findByIdAndUpdate(
      req.params.id,
      { price },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!safari) {
      return res.status(404).json({
        success: false,
        message: "Safari not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Safari price updated successfully!",
      safari,
    });
  } catch (error) {
    console.error("Update Safari Price Error:", error.name || "Error");
    res.status(500).json({
      success: false,
      message: "Failed to update safari price.",
    });
  }
};
