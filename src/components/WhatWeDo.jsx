import React from "react";
import { ChevronLeft, ChevronRight, Globe, Monitor, Smartphone, Rocket } from "lucide-react";
import Underline from "./Underline";
import "./WhatWeDo.css";
import bgPanel from "../assets/Rectangle 2.png";

const LOREM_SHORT =
  "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.";

const SERVICES = [
  { icon: Globe, title: "WEBSITE DESIGN", iconBg: "#FEECE9", iconColor: "#FD6C50" },
  { icon: Monitor, title: "WEB DEVELOPMENT", iconBg: "#FEF6E5", iconColor: "#F4B400" },
  { icon: Smartphone, title: "MOBILE APP DEVELOPMENT", iconBg: "#EBF3FC", iconColor: "#3B82F6" },
];

export default function WhatWeDo() {
  return (
    <section className="services-section">
      {/* Background Panel Image */}
      <img src={bgPanel} className="services-bg-panel" alt="" aria-hidden="true" />
      
      {/* Dashed outline curve on the right */}
      <div className="services-dashed-circle" />

      <div className="services-container">
        <div className="services-header">
          <h2 className="services-subtitle">What We Do</h2>
          <p className="services-title">
            For Your <Underline>Business</Underline>
          </p>
        </div>

        <div className="services-carousel-layout">
          {/* Left Navigation Buttons */}
          <div className="services-navigation">
            <button className="carousel-nav-btn prev-btn" aria-label="Previous service">
              <ChevronLeft size={20} />
            </button>
            <button className="carousel-nav-btn next-btn" aria-label="Next service">
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Cards slider track */}
          <div className="services-slider-track">
            {SERVICES.map((s) => {
              const IconComponent = s.icon;
              return (
                <div key={s.title} className="service-card">
                  <div 
                    className="service-icon-box" 
                    style={{ backgroundColor: s.iconBg, color: s.iconColor }}
                  >
                    <IconComponent size={24} />
                  </div>
                  <h3 className="service-card-title">{s.title}</h3>
                  <p className="service-card-desc">{LOREM_SHORT}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
