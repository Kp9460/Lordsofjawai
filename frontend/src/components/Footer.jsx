import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebook,
  FaWhatsapp
} from "react-icons/fa";

import "./Footer.css";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_LINK,
  CONTACT_WHATSAPP_URL,
  GMAIL_COMPOSE_URL,
  GOOGLE_MAPS_URL,
  LOCATION_QUERY,
} from "../config/contact.js";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src="/logo-transparent.png" alt="Lords of Jawai Leopard Safari" />
            </Link>

            <p>
              Discover the untamed beauty of Jawai.
              Experience the wilderness, explore the
              granite hills and create unforgettable memories.
            </p>

            <div className="footer-socials">
              <a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
                <FaWhatsapp size={19} />
              </a>

              <a href="https://www.instagram.com/lords_of_jawai/" target="_blank" rel="noreferrer" aria-label="Instagram">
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
            <a href="/#safaris">Birds &amp; Temple Safari</a>
            <a href="/#safaris">Village Culture Safari</a>
            <Link to="/safaris">Explore All</Link>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h3>Get In Touch</h3>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="footer-contact-item"
              aria-label={`Open ${LOCATION_QUERY} in Google Maps`}
            >
              <MapPin size={17} />
              <span>{LOCATION_QUERY}</span>
            </a>

            <a
              href={`tel:${CONTACT_PHONE_LINK}`}
              className="footer-contact-item"
              aria-label={`Call ${CONTACT_PHONE}`}
            >
              <Phone size={17} />
              <span>{CONTACT_PHONE}</span>
            </a>

            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noreferrer"
              className="footer-contact-item"
              aria-label={`Compose an email to ${CONTACT_EMAIL} in Gmail`}
            >
              <Mail size={17} />
              <span>{CONTACT_EMAIL}</span>
            </a>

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
