import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import "./Contact.css";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_LINK,
  CONTACT_WHATSAPP_URL,
  GMAIL_COMPOSE_URL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_URL,
  LOCATION_QUERY,
} from "../config/contact.js";

const Contact = () => {
  return (
    <section className="contact-section section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <span className="section-label">GET IN TOUCH</span>

          <h2>
            Your Wild Journey <br />
            <span>Starts Here.</span>
          </h2>

          <p>
            Have questions or planning your Jawai adventure? We'd love to help
            you create an unforgettable experience.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="contact-item contact-item-link"
              aria-label={`Open ${LOCATION_QUERY} in Google Maps`}
            >
              <div className="contact-icon">
                <MapPin />
              </div>

              <div>
                <h3>Our Location</h3>
                <p>Jawai, Rajasthan, India</p>
              </div>
            </a>

            {CONTACT_PHONE_LINK && (
              <a
                href={`tel:${CONTACT_PHONE_LINK}`}
                className="contact-item contact-item-link"
                aria-label={`Call ${CONTACT_PHONE}`}
              >
                <div className="contact-icon">
                  <Phone />
                </div>

                <div>
                  <h3>Call Us</h3>
                  <p>{CONTACT_PHONE}</p>
                </div>
              </a>
            )}

            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noreferrer"
              className="contact-item contact-item-link"
              aria-label={`Compose an email to ${CONTACT_EMAIL} in Gmail`}
            >
              <div className="contact-icon">
                <Mail />
              </div>

              <div>
                <h3>Email Us</h3>
                <p>{CONTACT_EMAIL}</p>
              </div>
            </a>

            <div className="contact-item">
              <div className="contact-icon">
                <Clock />
              </div>

              <div>
                <h3>Safari Hours</h3>
                <p>Early Morning – Evening</p>
              </div>
            </div>

            {CONTACT_WHATSAPP_URL && (
              <a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="contact-whatsapp"
                aria-label="Chat with us on WhatsApp"
              >
                <MessageCircle size={20} />
                Chat With Us
                <ArrowUpRight size={18} />
              </a>
            )}
          </div>

          <div className="contact-map">
            <div className="map-header">
              <div className="map-location">
                <MapPin size={18} />
                <div>
                  <h3>Explore Jawai</h3>
                  <p>Rajasthan, India</p>
                </div>
              </div>
              <span className="map-live-badge">OUR LOCATION</span>
            </div>

            <div className="map-frame">
              <iframe
                title="Jawai Rajasthan Location"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="map-directions"
            >
              <MapPin size={17} />
              Get Directions
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
