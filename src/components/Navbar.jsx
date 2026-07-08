import React from "react";
import "./Navbar.css";

const NAV_LINKS = [
  { name: "Home", href: "#home", active: true },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Contact Us", href: "#contact" }
];

// Custom brand SVGs that match standard Lucide designs
const FacebookIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Navbar() {
  const handleScroll = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Left: Navigation links */}
        <nav className="navbar-nav">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link ${link.active ? "active" : ""}`}
              onClick={(e) => handleScroll(e, link.href)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Center: Brand name */}
        <div className="navbar-logo">
          Dream Agency
        </div>

        {/* Right: Social icons in circles */}
        <div className="navbar-socials">
          <a href="#" className="social-circle" aria-label="Facebook">
            <FacebookIcon className="social-icon" />
          </a>
          <a href="#" className="social-circle" aria-label="LinkedIn">
            <LinkedinIcon className="social-icon" />
          </a>
          <a href="#" className="social-circle" aria-label="Instagram">
            <InstagramIcon className="social-icon" />
          </a>
        </div>
      </div>
    </header>
  );
}
