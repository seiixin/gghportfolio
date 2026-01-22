import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import Banner from "../Components/Home/Banner";
import Mobilesamples from "../Components/Home/Mobilesamples";
import FeaturedProjects from "../Components/Home/FeaturedProjects";
import Articles from "../Components/Home/Articles";
import ContactUs from "../Components/Home/ContactUs";
import Partnerships from "../Components/Home/Partnerships";

export default function Home() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <div className="relative w-full text-white">
      {/* ================= FIXED BACKGROUND STACK ================= */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* THUMBNAIL (ALWAYS VISIBLE) */}
        <img
          src="/thumbnail.png"
          alt="Background placeholder"
          className="h-full w-full object-cover"
          loading="eager"
        />

        {/* VIDEO (FADES IN WHEN READY) */}
        <video
          className={`
            absolute inset-0
            h-full w-full object-cover
            transition-opacity duration-700
            ${videoReady ? "opacity-100" : "opacity-0"}
          `}
          src="/livebackground.mp4"
          autoPlay
          loop
          muted
          playsInline
          onCanPlayThrough={() => setVideoReady(true)}
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section
        id="home-section"
        className="
          relative
          flex flex-col items-center
          px-5
          pt-16
          pb-20
          text-center
          sm:pt-20
          md:pt-24
          md:min-h-screen
        "
      >
        {/* LOGO */}
        <div className="mb-2 p-3">
          <img
            src="/ggh.png"
            alt="GGH Software Logo"
            className="
              h-24 w-24
              sm:h-32 sm:w-32
              md:h-44 md:w-44
              object-contain
            "
          />
        </div>

        {/* HEADLINE */}
        <h1
          className="
            max-w-4xl
            text-2xl font-extrabold leading-tight
            sm:text-3xl
            md:text-5xl
            lg:text-6xl
          "
        >
          Unleash Your Business Full <br />
          Potential with{" "}
          <span className="text-cyan-400">GGH SOFTWARE</span>
        </h1>

        {/* SUBTEXT */}
        <p
          className="
            mt-3 max-w-xl
            text-sm text-white/80
            sm:text-base
            md:mt-4 md:text-lg
          "
        >
          Transform Possibilities into Reality with GGH Software
        </p>

        {/* CTA */}
        <button
          onClick={() =>
            document
              .getElementById("contact-section")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="
            mt-6
            w-full max-w-xs
            rounded-full bg-white/90
            px-6 py-3
            text-sm font-semibold text-black
            transition hover:bg-white
            sm:w-auto
          "
        >
          Start Your Project Today <span className="ml-1">➜</span>
        </button>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <div
        className="
          relative
          space-y-16
          px-4
          sm:px-6
          md:space-y-28 md:px-0
        "
      >
        {/* FULL-BLEED BANNER */}
        <div className="relative left-1/2 right-1/2 w-screen -ml-[50vw] -mr-[50vw]">
          <Banner />
        </div>

        <Mobilesamples />
      </div>

      {/* ================= PARTNERSHIPS ================= */}
      <section id="partnerships-section">
        <Partnerships />
      </section>

      {/* ================= REMAINING SECTIONS ================= */}
      <div className="relative space-y-16 md:space-y-28">
        <section id="projects-section">
          <FeaturedProjects />
        </section>

        <section id="articles-section">
          <Articles />
        </section>

        <section id="contact-section">
          <ContactUs />
        </section>
      </div>
    </div>
  );
}
