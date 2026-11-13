import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import "./Contact.css";

const Contact = () => {
  // Apni actual contact details yahan add karna
  const phone = "YOUR_PHONE_NUMBER";
  const email = "YOUR_EMAIL_ADDRESS";
  const whatsappNumber = "91XXXXXXXXXX";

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
            <div className="contact-item">
              <div className="contact-icon">
                <MapPin />
              </div>

              <div>
                <h3>Our Location</h3>
                <p>Jawai, Rajasthan, India</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <Phone />
              </div>

              <div>
                <h3>Call Us</h3>
                <p>{phone}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <Mail />
              </div>

              <div>
                <h3>Email Us</h3>
                <p>{email}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <Clock />
              </div>

              <div>
                <h3>Safari Hours</h3>
                <p>Early Morning – Evening</p>
              </div>
            </div>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="contact-whatsapp"
            >
              <MessageCircle size={20} />
              Chat With Us
              <ArrowUpRight size={18} />
            </a>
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
              ```
              <span className="map-live-badge">OUR LOCATION</span>
              ```
            </div>

            <div className="map-frame">
              <iframe
                title="Jawai Rajasthan Location"
                src="https://www.google.com/maps?q=Jawai%20Rajasthan&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Jawai+Rajasthan"
              target="_blank"
              rel="noreferrer"
              className="map-directions"
            >
              ```
              <MapPin size={17} />
              ``` ``` Get Directions
              <ArrowUpRight size={17} />
              ```
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
