import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    // SDGs 색상 (arbitrary values를 위한 safelist)
    { pattern: /bg-\[#[A-F0-9]{6}\]/ },
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
