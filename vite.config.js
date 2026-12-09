import { defineConfig } from "vite";

export default defineConfig({
  // Relative URLs so the built site works at a GitHub Pages project path.
  base: "./",
  server: {
    port: 5173,
    strictPort: true,
  },
});
