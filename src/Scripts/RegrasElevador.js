import { definirAtivo } from "./Physics.js";
import { Regras } from "./Regras.js";

/**
 * Puzzle das salas do elevador (Exame e Recurso, sala 2).
 * - `e = new Elevador()` existe enquanto alguém, ou uma caixa, segura o botão `e`.
 *   Duas referências para o mesmo objeto: chega uma para ele não voltar a `null`.
 * - Opcional: um portão aberto enquanto há alguma coisa no botão `t`.
 * - As portas nascem quando os dois estão ao mesmo tempo na zona de chegada, e ficam.
 */
export class RegrasElevador extends Regras {
  #feito = false;

  /**
   * @param {object} opcoes opções de Regras, mais estas:
   * @param {import("./Elevador.js").Elevador} opcoes.elevador script do elevador
   * @param {THREE.Mesh[]} opcoes.botoesElevador botões com a tag "botao-e"
   * @param {THREE.Mesh} [opcoes.botaoPortao] botão com a tag "botao-t"
   * @param {THREE.Object3D} [opcoes.portao] portão aberto pelo botão t
   * @param {THREE.Mesh} [opcoes.botaoChegada] botão da chegada, só para o desenho
   */
  constructor(opcoes) {
    super(opcoes);
    this.elevador = opcoes.elevador;
    this.botoesElevador = opcoes.botoesElevador;
    this.botaoPortao = opcoes.botaoPortao;
    this.portao = opcoes.portao;
    this.botaoChegada = opcoes.botaoChegada;
  }

  // Substitui o método de Regras: elevador, portão t e chegada.
  atualizarPuzzle(toquesJava, toquesMatematica, toquesCaixas) {
    // Cada botão é lido à parte, pela sua tag, para pintar só o que está premido.
    let seguro = false;
    for (const botao of this.botoesElevador) {
      const tag = botao.userData.tag;
      const premido = toquesJava.has(tag) || toquesMatematica.has(tag) || toquesCaixas.has(tag);
      this.pintarBotao(botao, premido);
      seguro ||= premido;
    }
    this.elevador.segurar(seguro);

    if (this.portao) {
      const premido =
        toquesJava.has("botao-t") || toquesMatematica.has("botao-t") || toquesCaixas.has("botao-t");
      this.pintarBotao(this.botaoPortao, premido);
      definirAtivo(this.portao, !premido);
    }

    const juntos = toquesJava.has("chegada") && toquesMatematica.has("chegada");
    if (juntos && !this.#feito) {
      this.#feito = true;
      if (this.botaoChegada) this.pintarBotao(this.botaoChegada, true);
    }
    return this.#feito;
  }
}
