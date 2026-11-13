import { useEffect, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { apiUrl } from "../config/api";
import "./ManageGallery.css";

const API_URL = apiUrl("/api/gallery");

function ManageGallery() {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadingSlot, setUploadingSlot] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch all 15 gallery images
  const fetchGallery = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch gallery");
      }

      setGallery(data.gallery);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  // Replace gallery image
  const handleImageUpload = async (event, slot) => {
    const file = event.target.files[0];

    if (!file) return;

    // JPEG and WEBP validation
    const allowedTypes = ["image/jpeg", "image/webp"];
    const allowedExtensions = /\.(jpg|jpeg|webp)$/i;

    if (
      !allowedTypes.includes(file.type) ||
      !allowedExtensions.test(file.name)
    ) {
      setMessage("Only JPG and WebP images are allowed!");
      event.target.value = "";
      return;
    }

    // 2 MB validation
    if (file.size > 2 * 1024 * 1024) {
      setMessage("Image size must be less than 2 MB!");
      event.target.value = "";
      return;
    }

    try {
      setUploadingSlot(slot);
      setMessage("");

      const formData = new FormData();
      formData.append("image", file);

      const token = sessionStorage.getItem("adminToken");

      const response = await fetch(`${API_URL}/${slot}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Image upload failed");
      }

      // Update replaced image
      setGallery((prevGallery) =>
        prevGallery.map((item) => (item.slot === slot ? data.gallery : item)),
      );

      setMessage(`Slot ${slot} image replaced successfully!`);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setUploadingSlot(null);
      event.target.value = "";
    }
  };

  if (loading) {
    return <p>Loading gallery...</p>;
  }

  return (
    <div className="manage-gallery">
      <div className="manage-gallery-header">
        <div>
          <h2>Manage Gallery</h2>
          <p>Manage your 15 Jawai gallery images.</p>
        </div>

        <span>{gallery.length}/15 Images</span>
      </div>

      {message && <p className="gallery-message">{message}</p>}

      <div className="manage-gallery-grid">
        {gallery.map((item) => (
          <div className="manage-gallery-card" key={item.slot}>
            <div className="manage-gallery-image">
              <img
                src={item.image}
                alt={item.title || `Gallery image ${item.slot}`}
                loading="lazy"
                decoding="async"
              />

              <span>Slot {item.slot}</span>
            </div>

            <div className="manage-gallery-info">
              <h3>{item.title || `Gallery Image ${item.slot}`}</h3>

              <label className="replace-image-btn">
                {uploadingSlot === item.slot ? (
                  <>
                    <Loader2 size={17} className="spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <ImagePlus size={17} />
                    <span>Replace Image</span>
                  </>
                )}

                <input
                  type="file"
                  accept=".jpg,.jpeg,.webp,image/jpeg,image/webp"
                  hidden
                  disabled={uploadingSlot !== null}
                  onChange={(event) => handleImageUpload(event, item.slot)}
                />
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManageGallery;
