import { useCallback, useEffect, useState } from "react";
import { requestJson } from "../config/api";
import "./Bookings.css";

const toWhatsAppPhone = (phone) => {
  const digits = String(phone || "").replace(/\D/g, "");

  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return digits;
  if (digits.length === 11 && digits.startsWith("0")) return `91${digits.slice(1)}`;

  return "";
};

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusNotice, setStatusNotice] = useState(null);

  const token = sessionStorage.getItem("adminToken");

  // Fetch all bookings
  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const { response, data } = await requestJson("/api/bookings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch bookings");
      }

      if (!Array.isArray(data.bookings)) {
        throw new Error("Bookings API se list nahi mili. Backend URL aur /api/bookings route check karein.");
      }

      setBookings(data.bookings);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  // Update booking status
  const handleStatusChange = async (booking, status) => {
    const isNewConfirmation = status === "confirmed" && booking.status !== "confirmed";
    let whatsappWindow = null;

    setStatusNotice(null);

    // Open a window during the user's click so the browser does not block the WhatsApp tab.
    if (isNewConfirmation) {
      whatsappWindow = window.open("about:blank", "_blank");
      if (whatsappWindow) whatsappWindow.opener = null;
    }

    try {
      const { response, data } = await requestJson(`/api/bookings/${booking._id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error(data.message || "Status update failed");
      }

      setBookings((previousBookings) =>
        previousBookings.map((booking) =>
          booking._id === data.booking._id
            ? { ...booking, status: data.booking.status }
            : booking
        )
      );

      if (isNewConfirmation) {
        const whatsappPhone = toWhatsAppPhone(booking.phone);
        if (!whatsappPhone) {
          whatsappWindow?.close();
          setStatusNotice({
            type: "warning",
            text: "Booking confirmed, but the guest's phone number could not be prepared for WhatsApp.",
          });
          return;
        }

        const bookingDate = new Date(booking.date).toLocaleDateString("en-IN");
        const message = [
          `Hello ${booking.name}, your safari booking with Lords of Jawai is confirmed.`,
          "",
          `Safari: ${booking.safari}`,
          `Date: ${bookingDate}`,
          `Guests: ${booking.guests}`,
          "",
          "We look forward to welcoming you!",
        ].join("\n");
        const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;

        if (whatsappWindow) {
          whatsappWindow.location.href = whatsappUrl;
          setStatusNotice({
            type: "success",
            text: "Booking confirmed. WhatsApp is open with the message ready; press Send to notify the guest.",
          });
        } else {
          setStatusNotice({
            type: "warning",
            text: "Booking confirmed, but the browser blocked the WhatsApp tab.",
            whatsappUrl,
          });
        }
      }
    } catch (error) {
      whatsappWindow?.close();
      alert(error.message);
    }
  };

  // Delete booking
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) return;

    try {
      const { response, data } = await requestJson(`/api/bookings/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setBookings((previousBookings) =>
        previousBookings.filter((booking) => booking._id !== id)
      );
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) {
    return <p className="booking-message">Loading bookings...</p>;
  }

  if (error) {
    return (
      <div className="booking-error" role="alert">
        <p>{error}</p>
        <button type="button" onClick={fetchBookings}>Retry loading bookings</button>
      </div>
    );
  }

  return (
    <div className="bookings-page">
      <div className="bookings-heading">
        <div>
          <h2>All Bookings</h2>
          <p>Manage your safari reservations.</p>
        </div>

        <span className="booking-count">
          Total: {bookings.length}
        </span>
        <button className="booking-refresh-btn" type="button" onClick={fetchBookings}>
          Refresh
        </button>
      </div>

      {statusNotice && (
        <div className={`booking-notice ${statusNotice.type}`} role="status">
          {statusNotice.text}
          {statusNotice.whatsappUrl && (
            <a href={statusNotice.whatsappUrl} target="_blank" rel="noopener noreferrer">
              Open WhatsApp chat
            </a>
          )}
        </div>
      )}

      {bookings.length === 0 ? (
        <div className="empty-bookings">
          <h3>No Bookings Found</h3>
          <p>No bookings have reached this connected database yet. Submit a new enquiry on the website to confirm the booking flow.</p>
        </div>
      ) : (
        <div className="booking-table-wrapper">
          <table className="booking-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Safari</th>
                <th>Date</th>
                <th>Guests</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>
                    <strong>{booking.name}</strong>
                    <small>{booking.email}</small>
                  </td>

                  <td>{booking.safari}</td>

                  <td>
                    {new Date(booking.date).toLocaleDateString("en-IN")}
                  </td>

                  <td>{booking.guests}</td>

                  <td>{booking.phone}</td>

                  <td>
                    <select
                      className={`booking-status-select ${booking.status}`}
                      value={booking.status}
                      onChange={(e) =>
                        handleStatusChange(booking, e.target.value)
                      }
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>

                  <td>
                    <button
                      className="booking-delete-btn"
                      onClick={() => handleDelete(booking._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Bookings;
