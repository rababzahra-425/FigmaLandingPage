import React from "react";
import { Quote } from "lucide-react";
import Underline from "./Underline";
import "./Testimonials.css";

const LOREM_LONG =
  "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries.";

const TESTIMONIALS = [
  { quote: LOREM_LONG, name: "UI Soup" },
  { quote: LOREM_LONG, name: "UI Soup" },
];

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h2 className="testimonials-subtitle">Our Testimonials</h2>
          <p className="testimonials-title">
            What Our Clients Are <Underline>Saying</Underline>
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className={`testimonial-card ${i === 0 ? "featured-card" : "normal-card"}`}
            >
              <Quote size={28} className="testimonial-quote-icon" fill="currentColor" />
              <p className="testimonial-text">{t.quote}</p>
              <div className="testimonial-author">
                <span className="testimonial-author-dash">—</span> {t.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
