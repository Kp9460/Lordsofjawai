import { useEffect, useState } from "react";
import { requestJson } from "../config/api";
import "./ManageSafaris.css";

const ManageSafaris = () => {
  const [safaris, setSafaris] = useState([]);
  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const token = sessionStorage.getItem("adminToken");

  const fetchSafaris = async () => {
    try {
      setLoading(true);

      const { response, data } = await requestJson("/api/safaris", { cache: "no-store" });

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch safaris");
      }

      if (!Array.isArray(data.safaris)) {
        throw new Error("Safari API se package list nahi mili. Backend URL aur /api/safaris route check karein.");
      }

      setSafaris(data.safaris);

      const priceData = {};

      data.safaris.forEach((safari) => {
        priceData[safari._id] = Number(safari.price) > 0 ? String(safari.price) : "";
      });

      setPrices(priceData);
    } catch (error) {
      setMessage({
        type: "error",
        text: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSafaris();
  }, []);

  const handlePriceChange = (id, value) => {
    setPrices((previous) => ({
      ...previous,
      [id]: value,
    }));

    setMessage({ type: "", text: "" });
  };

  const handlePriceUpdate = async (id) => {
    const newPrice = prices[id];

    if (
      newPrice === "" ||
      !Number.isSafeInteger(Number(newPrice)) ||
      Number(newPrice) <= 0
    ) {
      setMessage({
        type: "error",
        text: "Please enter a valid whole-number price greater than zero.",
      });
      return;
    }

    try {
      setUpdatingId(id);
      setMessage({ type: "", text: "" });

      const { response, data } = await requestJson(`/api/safaris/${id}/price`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          price: Number(newPrice),
        }),
      });

      if (!response.ok) {
        throw new Error(data.message || "Price update failed");
      }

      setSafaris((previous) =>
        previous.map((safari) =>
          safari._id === id ? { ...safari, price: data.safari.price } : safari,
        ),
      );

      setMessage({
        type: "success",
        text: `${data.safari.name} price updated successfully!`,
      });
    } catch (error) {
      setMessage({
        type: "error",
        text: error.message,
      });
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="manage-safaris">
      {" "}
      <div className="safari-admin-heading">
        {" "}
        <div>
          {" "}
          <h2>Safari Pricing</h2>{" "}
          <p>Manage the prices of your existing safari packages.</p>{" "}
        </div>
        <span>Total Packages: {safaris.length}</span>
      </div>
      <div className="safari-price-info">
        <p>
          You can only update safari prices. Package details, images and
          descriptions will remain unchanged.
        </p>
      </div>
      {message.text && (
        <div className={`safari-message ${message.type}`}>{message.text}</div>
      )}
      <div className="safari-admin-list">
        {loading ? (
          <p>Loading safari packages...</p>
        ) : safaris.length === 0 ? (
          <div className="safari-message error">
            <p>No safari packages are stored in the connected database yet.</p>
            <p>Backend folder mein `npm run seed:safaris` chala kar initial packages add karein.</p>
            <button type="button" onClick={fetchSafaris}>Refresh packages</button>
          </div>
        ) : (
          <div className="safari-admin-grid">
            {safaris.map((safari) => (
              <div className="safari-admin-card" key={safari._id}>
                {safari.image && <img src={safari.image} alt={safari.name} loading="lazy" decoding="async" />}

                <div className="safari-admin-card-content">
                  <h3>{safari.name}</h3>

                  <p>{safari.duration}</p>

                  <div className="current-price">
                    <span>Current Price</span>
                    <strong>
                      {Number(safari.price) > 0
                        ? `₹${Number(safari.price).toLocaleString("en-IN")}`
                        : "Not set"}
                    </strong>
                  </div>

                  <label htmlFor={`price-${safari._id}`}>Update Price</label>

                  <div className="price-update-box">
                    <span>₹</span>

                    <input
                      id={`price-${safari._id}`}
                      type="number"
                      min="1"
                      step="1"
                      value={prices[safari._id] ?? ""}
                      onChange={(e) =>
                        handlePriceChange(safari._id, e.target.value)
                      }
                      placeholder="Enter new price"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePriceUpdate(safari._id)}
                    disabled={updatingId !== null}
                  >
                    {updatingId === safari._id ? "Updating..." : "Update Price"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageSafaris;
