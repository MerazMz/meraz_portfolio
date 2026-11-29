// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      xs: "420px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
      "3xl": "1920px",
      tall: { raw: "(min-height: 700px)" },
      fine: { raw: "(hover: hover) and (pointer: fine)" },
    },
    extend: {
      colors: {
        bg: "var(--background)",
        surface: "var(--surface)",
        raised: "var(--surface-raised)",
        line: "var(--border)",
        "line-subtle": "var(--border-subtle)",
        "line-strong": "var(--border-strong)",
        fg: "var(--foreground)",
        "fg-2": "var(--text-secondary)",
        "fg-3": "var(--text-muted)",
        accent: "var(--accent)",
        success: "var(--success)",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "ui-sans-serif", "system-ui", "sans-serif"],
        outfit: ["var(--font-outfit)", "ui-sans-serif", "system-ui", "sans-serif"],
        nyght: ['"Nyght Serif"', "Georgia", "ui-serif", "serif"],
        display: ["var(--font-display)", "var(--font-outfit)", "ui-sans-serif", "sans-serif"],
      },
      borderRadius: {
        control: "14px",
        panel: "20px",
        surface: "24px",
      },
      transitionTimingFunction: {
        standard: "cubic-bezier(0.22, 1, 0.36, 1)",
        enter: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        "marquee-reverse": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
        "scroll-cue": {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "45%": { transform: "scaleY(1)", transformOrigin: "top" },
          "55%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 40s) linear infinite",
        "marquee-reverse":
          "marquee-reverse var(--marquee-duration, 40s) linear infinite",
        "scroll-cue": "scroll-cue 2.4s cubic-bezier(0.65, 0, 0.35, 1) infinite",
      },
    },
  },
  plugins: [],
};
