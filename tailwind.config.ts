import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef8ff",
          100: "#d9efff",
          200: "#b6ddff",
          300: "#83c5ff",
          400: "#4ea6f7",
          500: "#1e80df",
          600: "#1667bc",
          700: "#14549a",
          800: "#16487d",
          900: "#173f68"
        }
      },
      boxShadow: {
        glow: "0 20px 80px rgba(30, 128, 223, 0.16)"
      },
      backgroundImage: {
        "soft-radial":
          "radial-gradient(circle at top, rgba(30, 128, 223, 0.14), transparent 34%), radial-gradient(circle at 80% 10%, rgba(244, 147, 79, 0.14), transparent 22%), linear-gradient(180deg, #ffffff 0%, #f7fbff 100%)"
      }
    }
  },
  plugins: []
};

export default config;
