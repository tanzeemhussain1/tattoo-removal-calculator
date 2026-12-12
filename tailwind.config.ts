import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: { primary: "#2563EB", section: "#F8FAFC", ink: "#111827", line: "#E5E7EB" }, fontFamily: { sans: ["'Inter Variable'", "Inter", "system-ui", "sans-serif"] } } },
  plugins: [],
};
export default config;
