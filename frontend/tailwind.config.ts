import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./dashboard/**/*.{js,ts,jsx,tsx,mdx}",
    "./maps/**/*.{js,ts,jsx,tsx,mdx}",
    "./charts/**/*.{js,ts,jsx,tsx,mdx}",
    "./ai-panels/**/*.{js,ts,jsx,tsx,mdx}",
    "./analytics/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#04070f",
        abyss: "#091325",
        cobalt: "#143766",
        cyanGlow: "#30d5ff",
        greenPulse: "#8effb6"
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(8, 20, 64, 0.5)",
        neon: "0 0 24px rgba(48, 213, 255, 0.35)"
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.8" },
          "50%": { opacity: "1" }
        },
        slideInUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        pulseGlow: "pulseGlow 2.8s ease-in-out infinite",
        slideInUp: "slideInUp 0.7s ease forwards"
      }
    }
  },
  plugins: []
};

export default config;
