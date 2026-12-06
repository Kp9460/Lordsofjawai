import { ArrowUpRight, MapPin, Mountain, PawPrint } from "lucide-react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">

          {/* Left Side - Images */}
          <div className="about-visual">
            <div className="about-image-main">
              <img
                src="/images/jawai-landscape.webp"
                alt="Beautiful granite hills of Jawai Rajasthan"
                loading="lazy"
                decoding="async"
              />

              <div className="about-image-label">
                <MapPin size={16} />
                <span>JAWAI, RAJASTHAN</span>
              </div>
            </div>

            <div className="about-experience-card">
              <span className="experience-number">01</span>
              <div>
                <h3>Wild by Nature</h3>
                <p>Untouched. Unforgettable.</p>
              </div>
            </div>

            <div className="about-decoration"></div>
          </div>

          {/* Right Side - Content */}
          <div className="about-content">
            <span className="about-eyebrow">
              <span className="about-eyebrow-line"></span>
              ABOUT JAWAI
            </span>

            <h2 className="about-title">
              Where The Wild
              <br />
              <span>Feels Like Home.</span>
            </h2>

            <p className="about-description">
              Hidden in the heart of Rajasthan, Jawai is a remarkable
              wilderness where rugged granite hills, open landscapes
              and extraordinary wildlife come together.
            </p>

            <p className="about-description">
              Famous for its elusive leopards and the unique coexistence
              of wildlife with local communities, Jawai offers an experience
              that goes beyond an ordinary safari.
            </p>

            <div className="about-highlights">
              <div className="about-highlight">
                <div className="highlight-icon">
                  <Mountain size={22} />
                </div>

                <div>
                  <h3>Ancient Landscapes</h3>
                  <p>Explore the dramatic granite hills of Jawai.</p>
                </div>
              </div>

              <div className="about-highlight">
                <div className="highlight-icon">
                  <PawPrint size={22} />
                </div>

                <div>
                  <h3>Wild Encounters</h3>
                  <p>Experience the wilderness with local guides.</p>
                </div>
              </div>
            </div>

            <Link to="/about" className="about-link">
              <span>Discover Our Story</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
