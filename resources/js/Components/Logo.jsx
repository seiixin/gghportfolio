import React from "react";

function Logo({ size = "navbar", className = "" }) {
  /**
   * size presets tuned for your actual design
   */
  const sizeMap = {
    navbar: "w-10 h-10",   // FIXED: hindi maliit, hindi rin oversized
    hero: "w-24 h-24",     // center logo sa hero
    heroLg: "w-28 h-28",   // optional if gusto mo mas dominant
  };

  return (
    <div className={`flex items-center ${className}`}>
      <img
        src="/ggh.png"
        alt="GGH Logo"
        className={`${sizeMap[size]} object-contain`}
      />
    </div>
  );
}

export default Logo;
