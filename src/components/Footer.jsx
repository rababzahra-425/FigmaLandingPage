import React from "react";
import { MapPin } from "lucide-react";
import "./Footer.css";

const LOREM_LONG =
  "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries."
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-info">
          <h2 className="footer-logo">Dream Agency</h2>
          <p className="footer-desc">{LOREM_LONG}</p>

          <p className="footer-label">GET IN TOUCH</p>
          <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="ENTER YOUR EMAIL"
              className="footer-input"
            />
            <button type="submit" className="footer-btn">
              Send
            </button>
          </form>
        </div>

        <div className="footer-map-container">
          <div className="footer-map-wrapper">
            <span className="map-placeholder-text">map</span>
            <div className="map-popup">
              <MapPin size={16} className="map-pin-icon" />
              <div className="map-popup-text">
                <div className="map-popup-title">Texas</div>
                <div className="map-popup-subtitle">United States</div>
                <a href="#" className="map-popup-link">
                  View Larger Map
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
