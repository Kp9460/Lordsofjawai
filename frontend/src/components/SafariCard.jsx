import { ArrowUpRight, Clock, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import "./SafariCard.css";

function SafariCard({ safari }) {
  return (
    <article className="safari-card">
      <div className="safari-card-image">
        <img
          src={safari.image}
          alt={safari.name || safari.title || "Jawai safari experience"}
          loading="lazy"
          decoding="async"
        />

        <div className="safari-card-image-overlay"></div>

        <span className="safari-card-subtitle">
          {safari.subtitle}
        </span>

        {safari.popular && (
          <span className="safari-popular-badge">
            MOST POPULAR
          </span>
        )}

        <span className="safari-card-number">
          0{safari.id}
        </span>
      </div>

      <div className="safari-card-content">
        <div className="safari-card-heading">
          <h3>{safari.title}</h3>

          <div className="safari-card-price">
            {Number(safari.price) > 0 ? (
              <>
                <span>FROM</span>
                <strong>₹{Number(safari.price).toLocaleString("en-IN")}</strong>
                <small>/ vehicle</small>
              </>
            ) : (
              <strong className="safari-card-price-on-request">Price on request</strong>
            )}
          </div>
        </div>

        <p className="safari-card-description">
          {safari.description}
        </p>

        <div className="safari-card-meta">
          <span>
            <Clock size={16} />
            {safari.duration}
          </span>

          <span>
            <Sun size={16} />
            {safari.timing}
          </span>
        </div>

        <div className="safari-card-divider"></div>

        <ul className="safari-card-features">
          {safari.features?.map((feature,idx) => (
            <li key={idx}>
              <span className="safari-feature-dot"></span>
              {feature}
            </li>
          ))}
        </ul>

        <Link
          to={`/contact?safari=${encodeURIComponent(safari.title)}`}
          className="safari-card-button"
        >
          <span>Enquire Now</span>
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  );
}

export default SafariCard;
