import { SceneManager } from "./SceneManager.js";

/**
 * Menu de pausa, aberto e fechado com a tecla Esc. O enunciado aceita-o como parte do HUD.
 * Enquanto está ativo, o ciclo de jogo em Nivel.js deixa de avançar os scripts e a física.
 */
export class Pausa {
  ativa = false;

  /** @param {HTMLElement} elemento div do menu de pausa, que existe em todas as páginas das salas */
  constructor(elemento) {
    this.element = elemento;
  }

  // Liga a tecla Esc e os quatro botões do menu de pausa.
  start() {
    window.addEventListener("keydown", (evento) => {
      // repeat: manter a tecla em baixo não deve abrir e fechar o menu sem parar.
      // Com uma pergunta aberta, Esc não mete a pausa por cima.
      const perguntaAberta = document.querySelector("#desafio")?.hidden === false;
      if (evento.code === "Escape" && !evento.repeat && !perguntaAberta) this.#alternar();
    });

    this.element.querySelector("#btnContinuar").addEventListener("click", () => this.#alternar());
    this.element.querySelector("#btnRepetirPausa").addEventListener("click", () => {
      SceneManager.loadScene(localStorage.getItem("nivelAtual") ?? "level1");
    });
    this.element.querySelector("#btnMapaPausa")?.addEventListener("click", () => {
      SceneManager.loadScene("mapa");
    });
    this.element.querySelector("#btnMenuPausa").addEventListener("click", () => {
      SceneManager.loadScene("index");
    });
  }

  // Abre a pausa se estiver fechada, fecha se estiver aberta.
  #alternar() {
    this.ativa = !this.ativa;
    this.element.hidden = !this.ativa;
    // O foco no primeiro botão permite continuar com Enter, sem usar o rato.
    if (this.ativa) this.element.querySelector("#btnContinuar").focus();
  }
}
