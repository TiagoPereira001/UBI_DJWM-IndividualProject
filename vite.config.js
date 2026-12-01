import { defineConfig } from "vite";

export default defineConfig({
  base: "./", // caminhos relativos: o jogo funciona em qualquer pasta ou servidor
  build: {
    chunkSizeWarningLimit: 5000, // o Rapier é grande: evita o aviso
    rolldownOptions: {
      // Lista de cenas. Uma página nova entra aqui e em scenes/ (ficha 3).
      // A raiz index.html só redireciona para scenes/index.html.
      input: {
        root: "index.html",
        menu: "scenes/index.html",
        mapa: "scenes/mapa.html",
        comojogar: "scenes/comojogar.html",
        creditos: "scenes/creditos.html",
        level1: "scenes/level1.html",
        level1b: "scenes/level1b.html",
        aulasconcluidas: "scenes/aulasconcluidas.html",
        level2: "scenes/level2.html",
        level2b: "scenes/level2b.html",
        exameconcluido: "scenes/exameconcluido.html",
        level3: "scenes/level3.html",
        level3b: "scenes/level3b.html",
        vitoria: "scenes/vitoria.html",
        derrota: "scenes/derrota.html",
      },
    },
  },
});
