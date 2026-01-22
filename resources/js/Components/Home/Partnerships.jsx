import React from "react";

const logos = [
  "/partnerships/AccountsParadise.png",
  "/partnerships/ghgi.png",
  "/partnerships/gunwadex.jpg",
  "/partnerships/mindimagination.png",
];

export default function Partnerships() {
  return (
    <section className="relative w-full overflow-hidden py-10">
      {/* ================= TITLE ================= */}
      <div className="relative mb-8 flex justify-center">
        {/* SOFT GLOW */}
        <div
          className="
            absolute
            top-5
            w-[240px]
            h-[80px]
            rounded-full
            bg-cyan-400/15
            blur-[70px]
          "
        />

        <h2
          className="
            relative
            z-10
            text-center
            text-xl
            font-semibold
            tracking-wide
            text-white
            md:text-2xl
          "
        >
          Partnerships
        </h2>
      </div>

      {/* ================= TRUE MARQUEE ================= */}
      <div className="relative w-full overflow-hidden">
        <div className="flex w-max animate-marquee-ultra items-center gap-28">
          {/* SET 1 */}
          {logos.map((src, i) => (
            <img
              key={`a-${i}`}
              src={src}
              alt="Partner logo"
              className="h-20 md:h-24 lg:h-28 w-auto object-contain opacity-90"
            />
          ))}

          {/* SET 2 */}
          {logos.map((src, i) => (
            <img
              key={`b-${i}`}
              src={src}
              alt="Partner logo"
              className="h-20 md:h-24 lg:h-28 w-auto object-contain opacity-90"
            />
          ))}

          {/* SET 3 (critical for seamless loop) */}
          {logos.map((src, i) => (
            <img
              key={`c-${i}`}
              src={src}
              alt="Partner logo"
              className="h-20 md:h-24 lg:h-28 w-auto object-contain opacity-90"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
