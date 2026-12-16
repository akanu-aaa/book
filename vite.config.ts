import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    outDir: "dist",
    assetsDir: "sousaku-js",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        sousaku: resolve(__dirname, "sousaku.html"),
      },
    },
  },
});
