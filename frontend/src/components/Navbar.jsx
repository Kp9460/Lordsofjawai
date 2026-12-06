import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import { CONTACT_WHATSAPP_NUMBER } from "../config/contact";
import "./Navbar.css";

const whatsappBookingMessage =
  "Hello Lords of Jawai! I would like to book a safari in Jawai. Please share the available safari options, dates, timings, and prices.";
const whatsappBookingUrl = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappBookingMessage)}`;

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          {/* Logo */}
          <Link to="/" className="navbar-logo" onClick={closeMenu}>
            <img
              className="navbar-logo-image"
              src="/logo-transparent.png"
              alt="Lords of Jawai Leopard Safari"
            />
          </Link>

          {/* Navigation */}
          <nav
            id="navbar-navigation"
            className={`navbar-navigation ${menuOpen ? "active" : ""}`}
          >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
            onClick={closeMenu}
          >
            About
          </NavLink>

          <NavLink
            to="/safaris"
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
            onClick={closeMenu}
          >
            Safaris
          </NavLink>

          <NavLink
            to="/gallery"
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
            onClick={closeMenu}
          >
            Gallery
          </NavLink>

          <NavLink
            to="/guest-reviews"
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
            onClick={closeMenu}
          >
            Reviews
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
            onClick={closeMenu}
          >
            Contact
          </NavLink>

            <div className="navbar-actions">
              <a
                href={whatsappBookingUrl}
                className="navbar-whatsapp-btn"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                aria-label="Start a safari booking conversation on WhatsApp"
                title="Book on WhatsApp"
              >
                <FaWhatsapp size={22} aria-hidden="true" focusable="false" />
              </a>
              <Link
                to="/safaris"
                className="navbar-book-btn"
                onClick={closeMenu}
              >
                <span>Book Safari</span>
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </nav>
        </div>

        <Link to="/" className="navbar-brand-name" onClick={closeMenu} aria-label="Lords of Jawai home">
          <span>Lords of Jawai</span>
          <small>Jawai · Rajasthan</small>
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="navbar-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
