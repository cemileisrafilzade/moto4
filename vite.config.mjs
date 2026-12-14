import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Migrated from Create React App: react-scripts is deprecated and pins
// webpack-dev-middleware 5.x, which has no fix for CVE-2026-76844.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  preview: { port: 3000 },
  css: {
    preprocessorOptions: {
      // TODO: migrate SCSS @import to @use.
      scss: { silenceDeprecations: ["import"] },
    },
  },
  // Keep CRA's output folder so existing deploy settings keep working.
  build: { outDir: "build" },
});
