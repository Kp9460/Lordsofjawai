import Review from "../models/Review.js";

export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .select("name location rating review createdAt")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      totalReviews: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Get Reviews Error:", error.name || "Error");
    return res.status(500).json({
      success: false,
      message: "Failed to load guest reviews.",
    });
  }
};

export const createReview = async (req, res) => {
  try {
    const { name, location = "", rating, review } = req.body || {};

    if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 80) {
      return res.status(400).json({
        success: false,
        message: "Please enter a name between 2 and 80 characters.",
      });
    }

    if (typeof location !== "string" || location.trim().length > 80) {
      return res.status(400).json({
        success: false,
        message: "Location must be 80 characters or fewer.",
      });
    }

    const numericRating = Number(rating);
    if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({
        success: false,
        message: "Please choose a rating from 1 to 5.",
      });
    }

    if (typeof review !== "string" || review.trim().length < 10 || review.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Your review must be between 10 and 1000 characters.",
      });
    }

    const savedReview = await Review.create({
      name: name.trim(),
      location: location.trim() || "Jawai, Rajasthan",
      rating: numericRating,
      review: review.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Guest review submitted successfully.",
      review: savedReview,
    });
  } catch (error) {
    console.error("Create Review Error:", error.name || "Error");
    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
};
