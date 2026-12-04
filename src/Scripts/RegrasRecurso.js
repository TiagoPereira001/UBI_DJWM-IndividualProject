import { definirAtivo } from "./Physics.js";
import { Regras } from "./Regras.js";

/**
 * Puzzle do Recurso. A ponte r só existe enquanto a Matemática segura o botão.
 * A escada s só existe enquanto o Java segura o dele. O recurso nasce quando
 * os dois já estão na plataforma do fim.
 */
export class RegrasRecurso extends Regras {
  #feito = false;

  /**
   * @param {object} opcoes opções de Regras, mais a ponte, a escada e os botões
   */
  constructor(opcoes) {
    super(opcoes);
    this.ponteR = opcoes.ponteR;
    this.escada = opcoes.escada;
    this.botaoR = opcoes.botaoR;
    this.botaoS = opcoes.botaoS;
  }

  // Substitui o método de Regras: a ponte r e a escada s.
  atualizarPuzzle(toquesJava, toquesMatematica) {
    const ponte = toquesMatematica.has("botao-r");
    definirAtivo(this.ponteR, ponte);
    this.pintarBotao(this.botaoR, ponte);

    const escadaLigada = toquesJava.has("botao-s");
    for (const degrau of this.escada) definirAtivo(degrau, escadaLigada);
    this.pintarBotao(this.botaoS, escadaLigada);

    const juntos = toquesJava.has("chegada") && toquesMatematica.has("chegada");
    if (juntos) this.#feito = true;
    return this.#feito;
  }
}
