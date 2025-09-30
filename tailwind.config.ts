import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "var(--background)",
          surface: "var(--surface)",
          fg: "var(--foreground)",
          mute: "var(--mute)",
          gold: "var(--gold)",
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "serif"],
        display: ["var(--font-cormorant)", "Cormorant Garamond", "serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "gold-shimmer": "goldShimmer 2s ease-in-out infinite",
        "marquee": "marquee 20s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        goldShimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(45deg, #D4AF37, #F4E4A6, #D4AF37)",
        "gold-shimmer": "linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.4), transparent)",
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
      },
      letterSpacing: {
        "tight": "-0.025em",
        "tighter": "-0.05em",
      },
    },
  },
  plugins: [],
};

export default config;
