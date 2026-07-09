/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // === INK (near-black neutrals) ===
        "ink-900": "#121211",
        "ink-800": "#1C1C1A",
        "ink-700": "#2A2A27",
        "ink-600": "#3D3D38",
        "ink-500": "#6B6B64",
        "ink-400": "#8A8A82",
        "ink-300": "#A8A8A0",
        "ink-200": "#C9C9C1",
        "ink-100": "#E5E5DE",
        "ink-50": "#F4F4EF",

        // === CREAM (warm paper) ===
        "cream-50": "#F7F4EC",
        "cream-100": "#F0EBE0",
        "cream-150": "#E8E1D3",
        "cream-200": "#DDD5C4",
        "cream-300": "#C4BBA8",
        "cream-400": "#A8A08F",

        // === JADE (deep botanical) ===
        "jade-900": "#0F241C",
        "jade-800": "#163829",
        "jade-700": "#1F4A3A",
        "jade-600": "#2C5E4A",
        "jade-500": "#3A7A61",
        "jade-400": "#5A9A80",
        "jade-300": "#82BBA3",
        "jade-200": "#AFD8C4",
        "jade-100": "#D4EDE0",
        "jade-50": "#EDF8F2",

        // === ROSE (warm accent) ===
        "rose-900": "#4A1A21",
        "rose-800": "#63242D",
        "rose-700": "#9B2335",
        "rose-600": "#9B2335",
        "rose-500": "#9B2335",
        "rose-400": "#9B2335",
        "rose-300": "#9B2335",
        "rose-200": "#F2C5CA",
        "rose-100": "#FAE8EA",
        "rose-50": "#FDF5F6",

        // === GOLD (luminous accent) ===
        "gold-900": "#4A3510",
        "gold-800": "#6B4C17",
        "gold-700": "#8F6620",
        "gold-600": "#B0802A",
        "gold-500": "#C99A3E",
        "gold-400": "#D9AE52",
        "gold-300": "#E7C87A",
        "gold-200": "#F2DEAC",
        "gold-100": "#FAF0D8",
        "gold-50": "#FDF9F0",

        // Semantic aliases
        "bg-primary": "#F7F4EC",
        "bg-card": "#081C15",
        "bg-card-soft": "#0F2E24",
        "bg-elevated": "#FFFFFF",

        "text-primary": "#121211",
        "text-secondary": "#3D3D38",
        "text-muted": "#8A8A82",
        "text-inverse": "#F7F4EC",
        "text-rose": "#9B2335",
        "text-gold": "#B0802A",
        "text-jade": "#2C5E4A",

        "accent-rose": "#9B2335",
        "accent-gold": "#B0802A",
        "accent-jade": "#2C5E4A",

        // === NEO-BRUTALIST PALETTE FROM MOCKUPS ===
        "neo-primary": "#012d1d",
        "neo-secondary": "#ac2471",
        "neo-green-light": "#88D8B0",
        "neo-green-pale": "#B7F0DB",
        "neo-pink-pale": "#FFE4F1",
        "neo-gold": "#ffdf96",
        "neo-surface": "#fff8f5",
        "neo-surface-card": "#FFFDF9",
        "neo-surface-container": "#f6ece7",
        "neo-surface-container-low": "#fcf2ed",
        "neo-outline": "#717973",
      },
      fontFamily: {
        serif: ["PlayfairDisplay", "Georgia", "serif"],
        display: ["PlayfairDisplay", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        sm: "0 2px 8px rgba(28,28,26,0.05)",
        md: "0 8px 20px rgba(28,28,26,0.08)",
        lg: "0 16px 36px rgba(28,28,26,0.12)",
        rose: "0 6px 18px rgba(200,90,106,0.25)",
        gold: "0 6px 18px rgba(176,128,42,0.22)",
      },
    },
  },
  plugins: [],
};
