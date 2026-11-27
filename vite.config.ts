
/// <reference types="vitest/config" />

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],

  // GitHub Pages: ruta del repositorio.
  // Electron y desarrollo: rutas relativas.
  base: mode === "pages"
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
