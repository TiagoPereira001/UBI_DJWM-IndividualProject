import { defineConfig } from "vite";

export default defineConfig({
  base: "./", // caminhos relativos: o jogo funciona em qualquer pasta ou servidor
  build: {
    chunkSizeWarningLimit: 5000, // o Rapier é grande: evita o aviso
    rolldownOptions: {
      // Lista de cenas. Uma página que não esteja aqui não entra na build (ficha 3).
      input: {
        menu: "index.html",
        mapa: "mapa.html",
        comojogar: "comojogar.html",
        creditos: "creditos.html",
        level1: "level1.html",
        aulasconcluidas: "aulasconcluidas.html",
        level2: "level2.html",
        exameconcluido: "exameconcluido.html",
        level3: "level3.html",
        vitoria: "vitoria.html",
        derrota: "derrota.html",
      },
    },
  },
});
