import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  CalendarDays,
  Users,
  User,
  Phone,
  Mail,
  MessageSquare,
} from "lucide-react";

import safaris from "../data/safaris";
import { requestJson } from "../config/api";
import "./BookingSection.css";

function BookingSection() {
  const [searchParams] = useSearchParams();
  const selectedSafari = searchParams.get("safari");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    safari: selectedSafari || "",
    date: "",
    guests: "2",
    message: "",
  });

  useEffect(() => {
    if (selectedSafari) {
      setFormData((prev) => ({
        ...prev,
        safari: selectedSafari,
      }));
    }
  }, [selectedSafari]);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // Calculate required safari vehicles
  const guestCount = Number(formData.guests) || 0;
  const safariCount = Math.ceil(guestCount / 6);

  const guestDistribution = Array.from(
    { length: safariCount },
    (_, index) => Math.min(6, guestCount - index * 6)
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({
      type: "",
      message: "",
    });

    const { name, phone, email, safari, date, guests } = formData;

    // Frontend validation
    if (name.trim().length < 3) {
      setStatus({
        type: "error",
        message: "Name must contain at least 3 characters.",
      });
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setStatus({
        type: "error",
        message: "Please enter a valid mobile number.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (!safari || !date) {
      setStatus({
        type: "error",
        message: "Please select safari and booking date.",
      });
      return;
    }

    if (
      !Number.isInteger(Number(guests)) ||
      Number(guests) < 1 ||
      Number(guests) > 12
    ) {
      setStatus({
        type: "error",
        message: "Guests must be between 1 and 20.",
      });
      return;
    }

    try {
      setLoading(true);

      const { response, data: result } = await requestJson("/api/bookings", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...formData,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          guests: Number(guests),
          safariCount,
        }),
      });

      if (!response.ok) {
        throw new Error(result.message || "Booking failed.");
      }

      setStatus({
        type: "success",
        message: result.message,
      });

      // Reset form after successful booking
      setFormData({
        name: "",
        phone: "",
        email: "",
        safari: "",
        date: "",
        guests: "2",
        message: "",
      });
    } catch (error) {
      console.error("Booking Error:", error);

      setStatus({
        type: "error",
        message: error.message || "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="booking-section section" id="booking">
      <div className="container">
        <div className="booking-wrapper">

          {/* LEFT CONTENT */}

          <div className="booking-content">
            <span className="booking-eyebrow">
              <span></span>
              BEGIN YOUR JOURNEY
            </span>

            <h2 className="booking-title">
              Your Wild
              <br />
              <span>Adventure Awaits.</span>
            </h2>

            <p className="booking-description">
              Ready to experience the magic of Jawai? Tell us about your plans
              and our team will help you organise your safari experience.
            </p>

            <div className="booking-info">
              <div className="booking-info-item">
                <CalendarDays size={21} />
                <div>
                  <h3>Choose Your Date</h3>
                  <p>Select your preferred safari date.</p>
                </div>
              </div>

              <div className="booking-info-item">
                <Users size={21} />
                <div>
                  <h3>Personalised Experience</h3>
                  <p>Plan your journey around your group.</p>
                </div>
              </div>

              <div className="booking-info-item">
                <MessageSquare size={21} />
                <div>
                  <h3>Easy Enquiry</h3>
                  <p>Share your details with our team.</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}

          <div className="booking-form-wrapper">
            <div className="booking-form-heading">
              <span>PLAN YOUR SAFARI</span>
              <h3>Make An Enquiry</h3>
              <p>Fill in your details to get started.</p>
            </div>

            <form onSubmit={handleSubmit} className="booking-form">

              <div className="booking-input-group">
                <label htmlFor="booking-name">Full Name</label>

                <div className="booking-input-box">
                  <User size={17} />

                  <input
                    type="text"
                    id="booking-name"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="booking-form-row">
                <div className="booking-input-group">
                  <label htmlFor="booking-phone">Phone Number</label>

                  <div className="booking-input-box">
                    <Phone size={17} />

                    <input
                      type="tel"
                      id="booking-phone"
                      name="phone"
                      placeholder="10-digit number"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={10}
                      inputMode="numeric"
                      required
                    />
                  </div>
                </div>

                <div className="booking-input-group">
                  <label htmlFor="booking-email">Email Address</label>

                  <div className="booking-input-box">
                    <Mail size={17} />

                    <input
                      type="email"
                      id="booking-email"
                      name="email"
                      placeholder="Your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="booking-form-row">
                <div className="booking-input-group">
                  <label htmlFor="booking-safari">Safari Package</label>

                  <select
                    id="booking-safari"
                    name="safari"
                    value={formData.safari}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Safari</option>

                    {safaris.map((safari) => (
                      <option key={safari.id} value={safari.title}>
                        {safari.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="booking-input-group">
                  <label htmlFor="booking-date">Safari Date</label>

                  <input
                    type="date"
                    name="date"
                    id="booking-date"
                    min={new Date().toLocaleDateString("en-CA")}
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* GUESTS INPUT */}

              <div className="booking-input-group">
                <label htmlFor="booking-guests">Number of Guests</label>

                <div className="booking-input-box">
                  <Users size={17} />

                  <input
                    type="number"
                    id="booking-guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    min="1"
                    max="12"
                    step="1"
                    required
                  />
                </div>

                {/* AUTOMATIC SAFARI VEHICLE CALCULATION */}

                {guestCount > 0 && guestCount <= 12 && (
                  <div className="booking-vehicle-info">
                    <Users size={16} />

                    <div>
                      <strong>
                        {safariCount} Safari{" "}
                        {safariCount === 1 ? "Vehicle" : "Vehicles"} Required
                      </strong>

                      <p>
                        {guestDistribution.join(" + ")} Guests
                      </p>

                      <small>
                        Maximum 6 guests per safari vehicle.
                      </small>
                    </div>
                  </div>
                )}
              </div>

              <div className="booking-input-group">
                <label htmlFor="booking-message">
                  Additional Message (Optional)
                </label>

                <textarea
                  id="booking-message"
                  name="message"
                  rows="3"
                  placeholder="Tell us about your requirements..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              {status.message && (
                <div className={`booking-message ${status.type}`}>
                  {status.message}
                </div>
              )}

              <button
                className="booking-submit-btn"
                type="submit"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Enquiry"}
              </button>

              <p className="booking-form-note">
                This is an enquiry, not a confirmed reservation.
              </p>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingSection;
