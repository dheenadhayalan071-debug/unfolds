import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        bone: "#F3F0E9",
        smoke: "#292929",
        olive: "#777B62",
        oliveDeep: "#5B5F49",
        oliveInk: "#565A44",
        sand: "#B7A895",
        wine: "#703C43",
        brand: "#D96929",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
      },
      letterSpacing: { widest2: "0.35em" },
    },
  },
  plugins: [],
};
export default config;
