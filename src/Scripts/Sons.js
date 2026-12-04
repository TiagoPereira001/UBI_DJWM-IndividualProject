// Sons do jogo, usados com o Audio do browser como na ficha 4.
const CAMINHOS = {
  salto: "assets/Sounds/phaseJump1.ogg",
  ficha: "assets/Sounds/confirmation_001.ogg",
  botao: "assets/Sounds/switch_002.ogg",
  portas: "assets/Sounds/open_001.ogg",
  derrota: "assets/Sounds/error_004.ogg",
  sucesso: "assets/Sounds/threeTone1.ogg",
};

const sons = {};

/**
 * Toca um som desde o início, mesmo que ainda estivesse a tocar.
 * O browser pode recusar o som antes de o jogador interagir com a página. Nesse
 * caso o jogo continua sem som e sem erro na consola.
 *
 * @param {string} nome nome do som, uma das chaves de CAMINHOS
 */
export function tocar(nome) {
  // As páginas estão em scenes/ e o public/assets fica um nível acima.
  sons[nome] ??= new Audio(`../${CAMINHOS[nome]}`);
  sons[nome].currentTime = 0;
  sons[nome].play().catch(() => {});
}
