import Booking from "../models/Booking.js";

export const createBooking = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      safari,
      date,
      guests,
      message = "",
    } = req.body || {};

    // Required fields validation
    if (
      typeof name !== "string"
      || typeof phone !== "string"
      || typeof email !== "string"
      || typeof safari !== "string"
      || typeof date !== "string"
      || guests === undefined
      || guests === null
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanSafari = safari.trim();

    // Name validation
    if (cleanName.length < 3 || cleanName.length > 80) {
      return res.status(400).json({
        success: false,
        message: "Name must be between 3 and 80 characters.",
      });
    }

    if (cleanSafari.length === 0 || cleanSafari.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid safari package.",
      });
    }

    if (typeof message !== "string" || message.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Message must be 1000 characters or fewer.",
      });
    }

    // Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mobile number.",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (cleanEmail.length > 254 || !emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address.",
      });
    }

    // Guest validation
    const guestCount = Number(guests);

    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 20) {
      return res.status(400).json({
        success: false,
        message: "Guests must be between 1 and 20.",
      });
    }

    // Date validation
    const bookingDate = new Date(date);

    if (Number.isNaN(bookingDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking date.",
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(date);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return res.status(400).json({
        success: false,
        message: "Booking date cannot be in the past.",
      });
    }

    // Save booking
    const newBooking = await Booking.create({
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      safari: cleanSafari,
      date: bookingDate,
      guests: guestCount,
      message: message.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Booking enquiry submitted successfully!",
      booking: newBooking,
    });

  } catch (error) {
    console.error("Booking Error:", error.name || "Error");

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .select("name phone email safari date guests message status createdAt")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      totalBookings: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get Bookings Error:", error.name || "Error");

    return res.status(500).json({
      success: false,
      message: "Failed to fetch bookings.",
    });
  }
};

export const getSingleBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    return res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error("Get Single Booking Error:", error);

    return res.status(400).json({
      success: false,
      message: "Invalid booking ID.",
    });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    // Check allowed status
    const allowedStatus = ["pending", "confirmed", "cancelled"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status.",
      });
    }

    // Find and update booking
    const booking = await Booking.findByIdAndUpdate(
      id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking status updated successfully!",
      booking,
    });
  } catch (error) {
    console.error("Update Booking Error:", error);

    return res.status(400).json({
      success: false,
      message: "Invalid booking ID.",
    });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findByIdAndDelete(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking deleted successfully!",
    });

  } catch (error) {
    console.error("Delete Booking Error:", error);

    return res.status(400).json({
      success: false,
      message: "Invalid booking ID.",
    });
  }
};
