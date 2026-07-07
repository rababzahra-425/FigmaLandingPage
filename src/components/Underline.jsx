import React from "react";
import "./Underline.css";

export default function Underline({ children }) {
  return (
    <span className="custom-underline">
      {children}
    </span>
  );
}
