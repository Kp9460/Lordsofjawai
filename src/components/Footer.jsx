import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebook,
  FaWhatsapp
} from "react-icons/fa";

import "./Footer.css";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              Lordsofjawai
            </Link>

            <p>
              Discover the untamed beauty of Jawai.
              Experience the wilderness, explore the
              granite hills and create unforgettable memories.
            </p>

            <div className="footer-socials">
              <a href="https://www.whatsapp.com/" target="_blank" rel="noreferrer" aria-label="Whatsapp">
                <FaWhatsapp size={19} />
              </a>

              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <FaInstagram size={19} />
              </a>

              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FaFacebook size={19} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3>Explore</h3>

            <Link to="/">Home</Link>
            <Link to="/about">About Jawai</Link>
            <Link to="/safaris">Our Safaris</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* Safari Links */}
          <div className="footer-links">
            <h3>Our Safaris</h3>

            <a href="/#safaris">Sunrise Safari</a>
            <a href="/#safaris">Sunset Safari</a>
            <a href="/#safaris">Full Day Safari</a>
            <Link to="/safaris">Explore All</Link>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h3>Get In Touch</h3>

            <p>
              <MapPin size={17} />
              Jawai, Rajasthan, India
            </p>

            <p>
              <Phone size={17} />
              YOUR_PHONE_NUMBER
            </p>

            <p>
              <Mail size={17} />
              YOUR_EMAIL_ADDRESS
            </p>

            <Link to="/contact" className="footer-contact-link">
              Plan Your Safari <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Jawai Safari.
            All rights reserved.
          </p>

          <p>
            Crafted with passion for the wild.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;