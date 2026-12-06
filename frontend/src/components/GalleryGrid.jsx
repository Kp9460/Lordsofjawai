import { ArrowUpRight } from "lucide-react";
import "./GalleryGrid.css";

function GalleryGrid({ images }) {
  return (
    <div className="gallery-grid">
      {images.map((image, index) => (
        <a
          href={image.src}
          target="_blank"
          rel="noreferrer"
          className={`gallery-item gallery-item-${index + 1}`}
          key={image.id}
          aria-label={`View ${image.title} image`}
        >
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
          />

          <div className="gallery-item-overlay">
            <div className="gallery-item-info">
              <span>{image.category}</span>
              <h3>{image.title}</h3>
            </div>

            <span className="gallery-item-icon">
              <ArrowUpRight size={20} />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}

export default GalleryGrid;
