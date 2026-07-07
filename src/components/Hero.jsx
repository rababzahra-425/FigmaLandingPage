import React from "react";
import Underline from "./Underline";
import "./Hero.css";
import vector1 from "../assets/Vector 1.png";
import vector3 from "../assets/Vector 3.png";
import maskGroup from "../assets/Mask Group.png";

export default function Hero() {
  return (
    <section className="hero-section">
      {/* Vector 1 (large background cream slope at the right) */}
      <img src={vector1} className="hero-bg-curve" alt="" aria-hidden="true" />

      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            We Help you
            <br />
            to grow your
            <br />
            <Underline>Business</Underline>
          </h1>
          <p className="hero-description">
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
          <button className="hero-btn">
            Get Started
          </button>
        </div>

        <div className="hero-image-area">
          <div className="hero-image-group">
            {/* Dashed outline shape */}
            <div className="hero-dashed-outline" />

            {/* Vector 3 (golden-yellow blob background) */}
            <img src={vector3} className="hero-blob-bg" alt="" aria-hidden="true" />

            {/* Mask Group (masked photo of the two men) */}
            <img src={maskGroup} className="hero-main-img" alt="Two men collaborating on a laptop" />
          </div>
        </div>
      </div>
    </section>
  );
}
