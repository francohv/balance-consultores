/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ---- Balance Consultores (namespaced: bc-*) ---- */
        "bc-paper": "#FFFFFF",
        "bc-mist": "#F6F7FB",
        "bc-line": "#E7E9F1",
        "bc-blue": "#1C50E0",
        "bc-blue-dark": "#1539A6",
        "bc-blue-bright": "#3A6BF5",
        "bc-blue-soft": "#EDF2FE",
        "bc-ink": "#0F1115",
        "bc-slate": "#3B4250",
        "bc-gray": "#6A7180",
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      maxWidth: {
        container: "1200px",
      },
      letterSpacing: {
        eyebrow: "0.16em",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        "bc-sm": "0 1px 2px rgba(15,17,21,0.04), 0 6px 16px rgba(15,17,21,0.05)",
        "bc-md": "0 2px 6px rgba(15,17,21,0.05), 0 16px 40px rgba(15,17,21,0.07)",
        "bc-blue": "0 10px 30px rgba(28,80,224,0.22)",
        "bc-float": "0 8px 30px rgba(15,17,21,0.10)",
      },
      backgroundImage: {
        "bc-hero":
          "radial-gradient(70% 60% at 80% 10%, rgba(58,107,245,0.14) 0%, rgba(255,255,255,0) 60%), linear-gradient(180deg, #F6F8FE 0%, #FFFFFF 55%)",
        "bc-grid":
          "linear-gradient(rgba(15,17,21,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,17,21,0.035) 1px, transparent 1px)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 1s ease both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
