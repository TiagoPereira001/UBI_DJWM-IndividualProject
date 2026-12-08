import { carregarTextura } from "../Materials/sprite.js";

// Imagens de cada estado de animação, dentro da pasta da personagem.
const FRAMES_POR_ESTADO = {
  idle: ["idle"],
  run: ["walk1", "walk2"],
  jump: ["jump"],
};

const SEGUNDOS_POR_FRAME = 0.12;

/**
 * Máquina de estados da animação de uma personagem: idle, run e jump.
 * Muda a imagem do sprite. As imagens são as do pacote, sem frames desenhados de novo.
 */
export class AnimadorPersonagem {
  estado = "idle";
  #frame = 0;
  #tempoNoFrame = 0;
  #sprite;
  #texturas;

  /**
   * Usa-se este método em vez do constructor, porque carregar imagens é assíncrono.
   *
   * @param {THREE.Mesh} sprite plano da personagem
   * @param {string} pasta pasta com as imagens
   * @returns {Promise<AnimadorPersonagem>} animador pronto a usar
   */
  static async criar(sprite, pasta) {
    const animador = new AnimadorPersonagem();
    animador.#sprite = sprite;
    animador.#texturas = {};
    for (const [estado, frames] of Object.entries(FRAMES_POR_ESTADO)) {
      animador.#texturas[estado] = await Promise.all(
        frames.map((frame) => carregarTextura(`${pasta}/${frame}.png`)),
      );
    }
    return animador;
  }

  /**
   * Avança o frame do estado atual e vira o sprite para o lado para onde anda.
   * Chamado a cada frame pelo script Player.
   *
   * @param {string} estado "idle", "run" ou "jump"
   * @param {number} horizontal direção do movimento: -1, 0 ou 1
   * @param {number} dt segundos desde o último frame
   */
  atualizar(estado, horizontal, dt) {
    if (estado !== this.estado) {
      this.estado = estado;
      this.#frame = 0;
      this.#tempoNoFrame = 0;
    }

    this.#tempoNoFrame += dt;
    const frames = this.#texturas[estado];
    if (this.#tempoNoFrame >= SEGUNDOS_POR_FRAME) {
      this.#tempoNoFrame = 0;
      this.#frame = (this.#frame + 1) % frames.length;
    }
    this.#sprite.material.map = frames[this.#frame];

    // Parada, a personagem continua virada para o último lado para onde andou.
    if (horizontal !== 0) this.#sprite.scale.x = horizontal;
  }
}
