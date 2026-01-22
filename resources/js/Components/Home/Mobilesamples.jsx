import React, { useEffect, useState } from "react";

const slides = ["/cp1.png", "/cp2.png", "/cp3.png"];

export default function Mobilesamples() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  /* =========================
   * FADE CHANGE
   * ========================= */
  const goTo = (next) => {
    setVisible(false);
    setTimeout(() => {
      setIndex(next);
      setVisible(true);
    }, 250);
  };

  const prev = () =>
    goTo(index === 0 ? slides.length - 1 : index - 1);

  const next = () =>
    goTo(index === slides.length - 1 ? 0 : index + 1);

  /* =========================
   * AUTO SLIDE
   * ========================= */
  useEffect(() => {
    const t = setInterval(() => {
      goTo(index === slides.length - 1 ? 0 : index + 1);
    }, 3000);
    return () => clearInterval(t);
  }, [index]);

  return (
    <section className="relative w-full overflow-hidden py-24 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-20 px-6 md:grid-cols-2">

        {/* ================= LEFT ================= */}
        <div>
          <h2 className="text-3xl font-extrabold leading-tight md:text-4xl lg:text-5xl">
            Ready to turn your <br />
            idea into a powerful <br />
            application?
          </h2>

          <p className="mt-6 max-w-md text-white/80">
            <span className="font-semibold text-white">At GGH Software,</span>{" "}
            we turn your ideas into custom web and mobile apps, plus innovative
            blockchain solutions.
          </p>
        </div>

        {/* ================= RIGHT ================= */}
        <div className="relative flex items-center justify-center">

          {/* 🔒 EXACT OVERLAY CONTAINER */}
          <div className="relative isolate">

            {/* SLIDE — SAME SIZE AS HOLDER */}
            <img
              src={slides[index]}
              alt="App screen"
              className={`
                absolute inset-0 z-20
                transition-opacity duration-300 ease-in-out
                ${visible ? "opacity-100" : "opacity-0"}
              `}
              draggable={false}
            />

            {/* IMAGE HOLDER */}
            <img
              src="/imageholder.png"
              alt="Hand holding phone"
              className="relative z-10"
              draggable={false}
            />
          </div>

          {/* CONTROLS */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/30 px-3 py-1 text-xl hover:bg-white/10"
          >
            ‹
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/30 px-3 py-1 text-xl hover:bg-white/10"
          >
            ›
          </button>

        </div>
      </div>
    </section>
  );
}
