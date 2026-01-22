import React, { useEffect, useState } from "react";

const projects = [
  "/projects/project1.png",
  "/projects/project2.png",
  "/projects/project3.png",
];

export default function FeaturedProjects() {
  const [index, setIndex] = useState(0);

  const next = () =>
    setIndex((i) => (i === projects.length - 1 ? 0 : i + 1));
  const prev = () =>
    setIndex((i) => (i === 0 ? projects.length - 1 : i - 1));

  useEffect(() => {
    const timer = setInterval(next, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden text-white">
      {/* ================= WRAPPER ================= */}
      <div
        className="
          mx-auto max-w-6xl px-4
          pt-24 pb-16
          md:flex md:min-h-screen md:flex-col md:justify-center
        "
      >
        {/* ================= HEADER ================= */}
        <div className="mb-4 text-center md:mb-10">
          <h2 className="text-2xl font-bold md:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-1 text-xs text-white/70 md:mt-2 md:text-base">
            with 100+ Completed Deliveries
          </p>
        </div>

        {/* ================= CAROUSEL ================= */}
        <div className="relative flex h-[260px] items-center justify-center sm:h-[320px] md:h-[520px]">
          <div className="relative h-full w-full">
            {projects.map((src, i) => {
              const position =
                i === index
                  ? "center"
                  : i === (index + 1) % projects.length
                  ? "right"
                  : i === (index - 1 + projects.length) % projects.length
                  ? "left"
                  : "hidden";

              return (
                <div
                  key={i}
                  className={`
                    absolute inset-0 flex items-center justify-center
                    transition-all duration-700 ease-in-out
                    ${
                      position === "center"
                        ? "z-30 scale-100 opacity-100"
                        : position === "left"
                        ? "-translate-x-[160px] md:-translate-x-[280px] scale-75 opacity-40 z-20"
                        : position === "right"
                        ? "translate-x-[160px] md:translate-x-[280px] scale-75 opacity-40 z-20"
                        : "opacity-0 scale-50 z-10"
                    }
                  `}
                >
                  <img
                    src={src}
                    alt="Project preview"
                    className="
                      w-[240px]
                      sm:w-[360px]
                      md:w-[620px]
                      lg:w-[820px]
                      rounded-xl shadow-2xl
                    "
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= CONTROLS ================= */}
        <div className="mt-3 flex flex-col items-center gap-3 md:mt-8">
          <div className="flex gap-4">
            <button
              onClick={prev}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 hover:bg-white/10"
            >
              ‹
            </button>
            <button
              onClick={next}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 hover:bg-white/10"
            >
              ›
            </button>
          </div>

          <div className="flex gap-2">
            {projects.map((_, i) => (
              <span
                key={i}
                className={`h-2 w-2 rounded-full ${
                  i === index ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
