import defaultTheme from "tailwindcss/defaultTheme";
import forms from "@tailwindcss/forms";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php",
    "./storage/framework/views/*.php",
    "./resources/views/**/*.blade.php",
    "./resources/js/**/*.jsx",
  ],

  theme: {
    extend: {
      /* ================= FONT ================= */
      fontFamily: {
        sans: ["Figtree", ...defaultTheme.fontFamily.sans],
      },

      /* ================= GLASS BLUR SCALE ================= */
      backdropBlur: {
        xs: "2px",
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "24px",
      },

      /* ================= GLASS SHADOW ================= */
      boxShadow: {
        glass:
          "0 10px 32px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.10)",
      },

      /* ================= RADIUS ================= */
      borderRadius: {
        glass: "1.125rem",
      },

      /* ================= SPACING ================= */
      spacing: {
        glass: "1.75rem",
      },

      /* ================= MARQUEE (SINGLE SOURCE) ================= */
      keyframes: {
        marquee: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-33.333333%,0,0)" },
        },
      },

      animation: {
        /* DEFAULT */
        marquee: "marquee 14s linear infinite",

        /* FAST */
        "marquee-fast": "marquee 10s linear infinite",

        /* VERY FAST (ULTRA) */
        "marquee-ultra": "marquee 10s linear infinite",

        /* SLOW */
        "marquee-slow": "marquee 22s linear infinite",
      },
    },
  },

  plugins: [
    forms,

    /* ================= GLASS COMPONENTS ================= */
    function ({ addComponents }) {
      addComponents({
        /* ================= PANELS ================= */
        ".glass-panel": {
          background: "rgba(255,255,255,0.10)",
          border: "1px solid rgba(255,255,255,0.22)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderRadius: "1.125rem",
          padding: "1.75rem",
          boxShadow:
            "0 10px 32px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.10)",
        },

        /* ================= INPUTS ================= */
        ".glass-input": {
          width: "100%",
          background: "rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.35)",
          color: "#fff",
          outline: "none",
          paddingTop: "0.5rem",
          paddingBottom: "0.5rem",
          fontSize: "0.875rem",
          transition: "border-color 150ms ease, background 150ms ease",
        },

        ".glass-input:focus": {
          borderBottomColor: "rgba(255,255,255,0.75)",
          background: "rgba(255,255,255,0.10)",
        },

        /* ================= ICON CIRCLES ================= */
        ".glass-icon": {
          background: "rgba(255,255,255,0.12)",
          border: "1px solid rgba(255,255,255,0.30)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          borderRadius: "9999px",
          width: "2.75rem",
          height: "2.75rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },

        /* ================= BUTTON ================= */
        ".glass-button": {
          marginTop: "1.5rem",
          padding: "0.6rem 2rem",
          background: "rgba(255,255,255,0.14)",
          border: "1px solid rgba(255,255,255,0.35)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          borderRadius: "9999px",
          fontWeight: "500",
          fontSize: "0.875rem",
          transition: "all 180ms ease",
        },

        ".glass-button:hover": {
          background: "rgba(255,255,255,0.22)",
        },
      });
    },
  ],
};
