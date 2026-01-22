import React from "react";
import Navbar from "../Components/Navbar";

export default function GuestLayout({ children }) {
  return (
    <div className="relative w-full text-white">
      {/* ================= FIXED VIDEO BACKGROUND ================= */}
      <div className="fixed inset-0 -z-10">
        <video
          className="h-full w-full object-cover"
          src="/livebackground.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= PAGE CONTENT ================= */}
      <main
        className="
          relative
          px-4
          pt-16
          sm:px-6
          sm:pt-20
          md:px-0
          md:pt-24
        "
      >
        {children}
      </main>
    </div>
  );
}
