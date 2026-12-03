import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Vite builds the site; the two plugins add React (JSX) and Tailwind CSS
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
