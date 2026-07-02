import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Noto Sans Thai", "Mitr", "Tahoma", "sans-serif"],
      },
      colors: {
        skyplay: "#32bdf2",
        royal: "#1258c8",
        sunshine: "#ffc72c",
        coral: "#f0645a",
        cream: "#fff8e8",
        ink: "#17325c"
      },
      boxShadow: {
        toy: "0 8px 0 rgba(112, 66, 20, .22), 0 14px 30px rgba(18, 88, 200, .18)",
        soft: "0 12px 40px rgba(23, 50, 92, .18)"
      }
    },
  },
  plugins: [],
};

export default config;
