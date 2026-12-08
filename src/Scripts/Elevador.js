import { definirAtivo } from "./Physics.js";

// Metade da altura da plataforma (construcao.js): a superfície fica 0,2 acima do centro.
const MEIA_ALTURA = 0.2;

/**
 * `e = new Elevador()`. Enquanto alguém segura o botão (uma personagem ou uma caixa),
 * a plataforma existe e anda entre as paragens, de cima para baixo e de baixo para cima,
 * com uma espera em cada uma. Quando ninguém a segura, volta a `null`: desaparece e,
 * da próxima vez que nascer, começa outra vez na primeira paragem.
 *
 * As regras do nível dizem se está seguro (segurar). Este script só a move, no passo fixo.
 */
export class Elevador {
  velocidade = 1.1; // unidades por segundo: devagar, para dar tempo de subir para ela
  espera = 1.4; // segundos parada em cada paragem

  #ligado = false;
  #y;
  #alvo = 1;
  #sentido = 1;
  #pausa = 0;

  /**
   * Guarda a plataforma e as paragens. O elevador começa desligado, em baixo.
   * @param {THREE.Mesh} plataforma plataforma criada com plataformaElevador
   * @param {number[]} paragens alturas onde pára, de baixo para cima
   */
  constructor(plataforma, paragens) {
    this.plataforma = plataforma;
    this.paragens = paragens;
    this.#y = paragens[0];
    this.#pausa = this.espera; // nasce parado, para dar tempo de subir para ele
  }

  /**
   * Liga ou desliga o elevador. Desligado, a plataforma desaparece e volta à primeira paragem.
   * @param {boolean} ligado true enquanto houver uma referência a segurá-lo
   */
  segurar(ligado) {
    if (ligado === this.#ligado) return;
    this.#ligado = ligado;
    definirAtivo(this.plataforma, ligado);
    if (ligado) return;

    // Volta a null: a próxima instância nasce em baixo, parada.
    this.#y = this.paragens[0];
    this.#alvo = 1;
    this.#sentido = 1;
    this.#pausa = this.espera;
    const corpo = this.plataforma.userData.rigidBody;
    corpo.setTranslation({ x: corpo.translation().x, y: this.#y - MEIA_ALTURA }, true);
  }

  // A cada passo da física: espera na paragem ou anda em direção à seguinte.
  fixedUpdate() {
    if (!this.#ligado) return;
    const passo = this.plataforma.userData.physics.timestep;

    if (this.#pausa > 0) {
      this.#pausa -= passo;
      return;
    }

    const destino = this.paragens[this.#alvo];
    const falta = destino - this.#y;
    const avanco = this.velocidade * passo;
    if (Math.abs(falta) <= avanco) {
      this.#y = destino;
      this.#pausa = this.espera;
      // Vai e volta: no topo e no fundo muda de sentido.
      if (this.#alvo + this.#sentido < 0 || this.#alvo + this.#sentido >= this.paragens.length) {
        this.#sentido = -this.#sentido;
      }
      this.#alvo += this.#sentido;
    } else {
      this.#y += Math.sign(falta) * avanco;
    }

    const corpo = this.plataforma.userData.rigidBody;
    corpo.setNextKinematicTranslation({ x: corpo.translation().x, y: this.#y - MEIA_ALTURA });
  }
}
