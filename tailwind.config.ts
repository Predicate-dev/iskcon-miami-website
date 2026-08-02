import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        saffron: {
          DEFAULT: "#E4761B",
          50: "#FDF6ED",
          100: "#FAE8D2",
          200: "#F4CEA1",
          300: "#EFB271",
          400: "#EA9446",
          500: "#E4761B",
          600: "#C25D12",
          700: "#98470F",
          800: "#6D330C",
          900: "#452008"
        },
        plum: {
          DEFAULT: "#2E1A2B",
          50: "#F6F1F5",
          100: "#E9DCE7",
          200: "#CFB6CB",
          300: "#AE8CA8",
          400: "#856180",
          500: "#5D3F59",
          600: "#472F44",
          700: "#3A2537",
          800: "#2E1A2B",
          900: "#1D0F1B"
        },
        cream: {
          DEFAULT: "#FAF5EC",
          50: "#FFFDF9",
          100: "#FAF5EC",
          200: "#F3E9D7",
          300: "#E8D8BE"
        },
        gold: "#D9A441",
        lotus: "#C4577B",
        tulasi: "#3F6B4A",
        darkBrown: "#2E1A2B"
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      },
      letterSpacing: {
        eyebrow: "0.28em"
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(46, 26, 43, 0.18)",
        lift: "0 30px 80px -30px rgba(46, 26, 43, 0.35)",
        ring: "0 0 0 1px rgba(46, 26, 43, 0.06)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(60% 55% at 15% 10%, rgba(228, 118, 27, 0.28) 0%, transparent 60%), radial-gradient(50% 50% at 85% 15%, rgba(217, 164, 65, 0.26) 0%, transparent 55%), radial-gradient(55% 60% at 60% 95%, rgba(196, 87, 123, 0.20) 0%, transparent 60%)",
        "gold-line": "linear-gradient(90deg, transparent, rgba(217, 164, 65, 0.6), transparent)"
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" }
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
        float: "float 9s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
