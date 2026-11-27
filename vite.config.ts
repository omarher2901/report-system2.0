
/// <reference types="vitest/config" />

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],

  // GitHub Pages y Electron utilizan rutas diferentes.
  base:
    mode === "pages"
      ? "/report-system2.0/"
      : "./",

  build: {
    chunkSizeWarningLimit: 2000,
  },

  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
}));
