import { criarZona } from "../Prefabs/zona.js";
import { definirAtivo, percorrerIntersecoes } from "./Physics.js";
import { tocar } from "./Sons.js";

/**
 * Placa no chão que abre uma pergunta. A resposta certa desliga um muro.
 * O painel é HTML, como o menu e a pausa das fichas 3 e 4. Enquanto está
 * aberto, Nivel.js trata `parado` como a pausa: o jogo não avança.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie topo do bloco onde a placa assenta
 * @param {string} tag etiqueta lida por Desafio
 * @param {number} cor cor da placa
 * @param {number} [largura] largura da placa
 * @returns {THREE.Mesh} placa com sensor
 */
export function criarPlaca(fisica, mundo, nome, x, superficie, tag, cor, largura = 1.6) {
  // Faixa baixa no chão. O sensor apanha os pés sem tapar o botão nem a personagem.
  const placa = criarZona(fisica, nome, x, superficie + 0.16, largura, 0.22, cor, tag);
  placa.position.z = 1.2;
  mundo.add(placa);
  return placa;
}

/**
 * Perguntas de Matemática ou de Java. Cada uma só reage à personagem dona
 * da placa e, quando acertam, abre o muro associado.
 */
export class Desafio {
  parado = false;

  /**
   * @param {object} opcoes
   * @param {RAPIER.World} opcoes.fisica mundo da física
   * @param {THREE.Object3D} opcoes.java personagem Java
   * @param {THREE.Object3D} opcoes.matematica personagem Matemática
   * @param {object[]} opcoes.perguntas perguntas deste nível
   */
  constructor({ fisica, java, matematica, perguntas }) {
    this.fisica = fisica;
    this.java = java;
    this.matematica = matematica;
    this.perguntas = perguntas;
    this.elemento = document.querySelector("#desafio");
    this.#quem = this.elemento.querySelector("#desafioQuem");
    this.#texto = this.elemento.querySelector("#desafioPergunta");
    this.#opcoes = this.elemento.querySelector("#desafioOpcoes");
    this.#aviso = this.elemento.querySelector("#desafioAviso");
  }

  #quem;
  #texto;
  #opcoes;
  #aviso;
  #aberta = null;

  fixedUpdate() {
    if (this.#aberta) return;

    for (const pergunta of this.perguntas) {
      if (pergunta.resolvida) continue;
      const dono = pergunta.dono === "java" ? this.java : this.matematica;
      if (this.#toca(dono, pergunta.tag)) {
        this.#abrir(pergunta);
        return;
      }
    }
  }

  #toca(pessoa, tag) {
    let achou = false;
    percorrerIntersecoes(this.fisica, pessoa, (outro) => {
      if (outro.userData.tag === tag) achou = true;
    });
    return achou;
  }

  #abrir(pergunta) {
    this.#aberta = pergunta;
    this.parado = true;
    this.#quem.textContent = pergunta.dono === "java" ? "Prova de Java" : "Prova de Matemática";
    this.#texto.textContent = pergunta.pergunta;
    this.#aviso.textContent = "";
    this.#opcoes.replaceChildren();

    pergunta.opcoes.forEach((texto, indice) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.textContent = texto;
      botao.addEventListener("click", () => this.#responder(indice));
      this.#opcoes.append(botao);
    });

    this.elemento.hidden = false;
    this.#opcoes.querySelector("button").focus();
  }

  #responder(indice) {
    const pergunta = this.#aberta;
    if (indice !== pergunta.certa) {
      this.#aviso.textContent = "Essa não. A porta continua fechada.";
      tocar("derrota");
      return;
    }

    pergunta.resolvida = true;
    definirAtivo(pergunta.muro, false);
    tocar("sucesso");
    this.#fechar();
  }

  #fechar() {
    this.#aberta = null;
    this.parado = false;
    this.elemento.hidden = true;
  }
}
