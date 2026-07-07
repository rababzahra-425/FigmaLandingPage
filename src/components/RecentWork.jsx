import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Underline from "./Underline";
import "./RecentWork.css";
import bgPanel from "../assets/Rectangle 13.png";
import uiSoup from "../assets/ui_soup_preview.png";

const LOREM_MED =
  "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";

const WORK = [
  { name: "UI Soup", img: uiSoup },
  { name: "Goldcrown Labs", img: uiSoup },
  { name: "Close Concierge", img: uiSoup },
];

export default function RecentWork() {
  return (
    <section className="portfolio-section">
      {/* Background Panel Image */}
      <img src={bgPanel} className="portfolio-bg-panel" alt="" aria-hidden="true" />

      <div className="portfolio-container">
        {/* Section Header */}
        <div className="portfolio-header">
          <div className="portfolio-intro">
            <h2 className="portfolio-subtitle">Our Recent Work</h2>
            <p className="portfolio-title">
              By Our <Underline>Experts</Underline>
            </p>
          </div>
          <p className="portfolio-header-desc">{LOREM_MED}</p>
        </div>

        {/* Cards Row */}
        <div className="portfolio-grid-wrapper">
          <div className="portfolio-grid">
            {WORK.map((w) => (
              <div key={w.name} className="portfolio-card">
                <div className="portfolio-preview-container">
                  <img src={w.img} className="portfolio-preview-img" alt={`${w.name} project preview`} />
                </div>
                <div className="portfolio-card-info">
                  <h3 className="portfolio-card-title">{w.name}</h3>
                  <button className="portfolio-card-btn">
                    View Work
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Navigation at the bottom-left */}
        <div className="portfolio-carousel-nav">
          <button className="portfolio-nav-btn prev" aria-label="Previous page">
            <ChevronLeft size={20} />
          </button>
          <button className="portfolio-nav-btn next" aria-label="Next page">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
