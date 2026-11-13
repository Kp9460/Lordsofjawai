import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background Image */}
      <div className="hero-background"></div>

      {/* Dark Overlay */}
      <div className="hero-overlay"></div>

      {/* Hero Content */}
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-location">
            <MapPin size={15} />
            <span>JAWAI, RAJASTHAN, INDIA</span>
          </div>

          <p className="hero-eyebrow">
            DISCOVER THE WILD
          </p>

          <h1 className="hero-title">
            Into The Wild,
            <br />
            <span>Beyond The Ordinary.</span>
          </h1>

          <p className="hero-description">
            Discover the untamed beauty of Jawai, where majestic
            leopards roam freely among ancient granite hills and
            every safari brings you closer to nature.
          </p>

          <div className="hero-actions">
            <Link to="/safaris" className="hero-primary-btn">
              <span>Explore Safaris</span>
              <ArrowUpRight size={18} />
            </Link>

            <a href="#about" className="hero-secondary-btn">
              Discover Jawai
            </a>
          </div>

          <div className="hero-note">
            <span className="hero-note-line"></span>
            <span>AN UNFORGETTABLE WILDERNESS EXPERIENCE</span>
          </div>
        </div>
      </div>

      {/* Bottom Information */}
      <div className="hero-bottom">
        <div className="hero-bottom-item">
          <span className="hero-bottom-number">01</span>
          <span className="hero-bottom-label">WILD ENCOUNTERS</span>
        </div>

        <div className="hero-bottom-item">
          <span className="hero-bottom-number">02</span>
          <span className="hero-bottom-label">ANCIENT LANDSCAPES</span>
        </div>

        <div className="hero-bottom-item">
          <span className="hero-bottom-number">03</span>
          <span className="hero-bottom-label">LOCAL EXPERIENCES</span>
        </div>

        <a href="#about" className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
}

export default Hero;
