import React from "react";
import Underline from "./Underline";
import "./AboutUs.css";
import teamPhoto from "../assets/Mask Group (1).png";
import yellowBlob from "../assets/Vector 3.png";

const LOREM_MED =
  "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";

export default function AboutUs() {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* Left Column: Visual graphics group */}
        <div className="about-image-area">
          <div className="about-image-group">
            {/* Dashed circular outline */}
            <div className="about-dashed-outline" />

            {/* Vector 3 (golden-yellow blob background) */}
            <img src={yellowBlob} className="about-blob-bg" alt="" aria-hidden="true" />

            <img src={teamPhoto} className="about-main-img" alt="Our team collaborating in the office" />
          </div>
        </div>

        <div className="about-content">
          <h2 className="about-subtitle">About Us</h2>
          <p className="about-title">
            Fake or <Underline>Real</Underline>
          </p>
          <p className="about-desc">{LOREM_MED}</p>
          <p className="about-desc">{LOREM_MED}</p>
          <button className="about-btn">
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
}
