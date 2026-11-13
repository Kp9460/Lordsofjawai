import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiUrl } from "../config/api";
import "./Gallery.css";

// Default Gallery Images
const galleryImages = [
  {
    id: 1,
    src: "/images/gallery/leopard-rocks.webp",
    alt: "Leopard resting on the rocky hills of Jawai",
    title: "The Elusive Leopard",
  },
  {
    id: 2,
    src: "/images/gallery/granite-hills.webp",
    alt: "Granite hills and rugged landscape in Jawai",
    title: "Ancient Granite Hills",
  },
  {
    id: 3,
    src: "/images/gallery/safari-jeep.webp",
    alt: "Safari vehicle exploring the Jawai wilderness",
    title: "Into The Wilderness",
  },
  {
    id: 4,
    src: "/images/gallery/golden-sunset.webp",
    alt: "Golden sunset over the Jawai landscape",
    title: "When The Sun Goes Down",
  },
  {
    id: 5,
    src: "/images/gallery/wildlife-nature.webp",
    alt: "Natural wildlife habitat in the Jawai region",
    title: "Life In The Wild",
  },
  {
    id: 6,
    src: "/images/gallery/jawai-landscape.webp",
    alt: "Panoramic view of the Jawai landscape",
    title: "Discover Jawai",
  },
];

function Gallery() {
  const [adminImages, setAdminImages] = useState(galleryImages);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await fetch(apiUrl("/api/gallery"));

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch gallery");
        }

       if (Array.isArray(data.gallery) && data.gallery.length > 0) {
  setAdminImages(data.gallery);
}
      } catch (error) {
        console.error("Gallery Error:", error.message);
      }
    };

    fetchGallery();
  }, []);


  return (
    <section className="gallery-section section" id="gallery">
      {" "}
      <div className="container">
        {/* HEADER */}
        <div className="gallery-header">
          <div className="gallery-heading">
            <span>JAWAI THROUGH OUR LENS</span>
            <h2>Moments in the Wild</h2>
          </div>

          <p className="gallery-description">
            From elusive leopards to golden sunsets, discover the untamed beauty
            and unforgettable moments that make Jawai extraordinary.
          </p>
        </div>

        {/* HORIZONTAL SCROLLING GALLERY */}
        <div className="gallery-marquee">
          <div className="gallery-track">
            {[...adminImages, ...adminImages].map((item, index) => (
              <div
                className="gallery-item"
                key={`${item._id || item.id}-${index}`}
              >
                <img
                  src={item.image || item.src}
                  alt={item.title || item.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <div className="gallery-footer">
          <p>Every photograph tells a story. Come create your own.</p>

          <Link to="/contact" className="gallery-cta">
            <span>Experience Jawai</span>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
} 

export default Gallery;
