import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// atajan.org is served from the domain root by GitHub Pages.
export default defineConfig({
  base: "/",
  plugins: [react()],
});
