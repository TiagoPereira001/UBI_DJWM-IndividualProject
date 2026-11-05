import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    chunkSizeWarningLimit: 5000,
    rolldownOptions: {
      input: {
        menu: "index.html",
        level1: "level1.html",
        vitoria: "vitoria.html",
        derrota: "derrota.html",
      },
    },
  },
});
