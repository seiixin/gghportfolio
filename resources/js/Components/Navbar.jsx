import React, { useState } from "react";
import { router, usePage } from "@inertiajs/react";
import Logo from "@/Components/Logo.jsx";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { url } = usePage();

  const isHome = url === "/" || url.startsWith("/#");

  const scrollTo = (id) => {
    setOpen(false);

    if (isHome) {
      // Already on Home → just scroll
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    }

    // Not on Home → go Home first, then scroll
    router.visit("/", {
      onFinish: () => {
        // wait for DOM to mount
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
          });
        }, 100);
      },
    });
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 left-0 z-50 w-full backdrop-blur-md bg-black/40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* LEFT: LOGO */}
          <div
            onClick={() => scrollTo("home-section")}
            className="flex cursor-pointer items-center gap-3"
          >
            <div className="scale-75 origin-left">
              <Logo />
            </div>
            <span className="text-lg font-semibold tracking-wide text-white">
              GGH Software
            </span>
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:block rounded-full bg-white/10 px-6 py-3">
            <ul className="flex items-center gap-8 text-sm font-medium text-white">
              <li>
                <button onClick={() => scrollTo("home-section")} className="hover:opacity-70">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("partnerships-section")} className="hover:opacity-70">
                  Partnerships
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("projects-section")} className="hover:opacity-70">
                  Projects
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("articles-section")} className="hover:opacity-70">
                  Articles
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("contact-section")} className="hover:opacity-70">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* ================= MOBILE DROPDOWN ================= */}
        {open && (
          <div className="md:hidden bg-black/90 backdrop-blur-lg px-6 pb-6">
            <ul className="flex flex-col gap-4 text-sm font-medium text-white">
              <button onClick={() => scrollTo("home-section")}>Home</button>
              <button onClick={() => scrollTo("partnerships-section")}>Partnerships</button>
              <button onClick={() => scrollTo("projects-section")}>Projects</button>
              <button onClick={() => scrollTo("articles-section")}>Articles</button>
              <button onClick={() => scrollTo("contact-section")}>Contact Us</button>
            </ul>
          </div>
        )}
      </nav>

      {/* NAVBAR SPACER */}
      <div className="h-[80px]" />
    </>
  );
}

export default Navbar;
