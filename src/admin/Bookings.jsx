import { useCallback, useEffect, useState } from "react";
import { requestJson } from "../config/api";
import "./Bookings.css";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
  const handleStatusChange = async (id, status) => {
    try {
      const { response, data } = await requestJson(`/api/bookings/${id}/status`, {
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
          booking._id === id
            ? { ...booking, status: data.booking.status }
            : booking
        )
      );
    } catch (error) {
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
                        handleStatusChange(booking._id, e.target.value)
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
