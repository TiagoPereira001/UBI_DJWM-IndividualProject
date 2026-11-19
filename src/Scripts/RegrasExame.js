import { definirAtivo } from "./Physics.js";
import { Regras } from "./Regras.js";

/**
 * Puzzle do Exame. Cada um segura o `new` da ponte do outro. O exame
 * só nasce quando os dois já estão do outro lado do null.
 */
export class RegrasExame extends Regras {
  #exameCriado = false;

  /**
   * @param {object} opcoes opções de Regras, mais estas:
   * @param {THREE.Object3D} opcoes.ponteP ponte do Java
   * @param {THREE.Object3D} opcoes.ponteQ ponte da Matemática
   * @param {THREE.Mesh} opcoes.botaoP botão que instancia p, ao alcance da Matemática
   * @param {THREE.Mesh} opcoes.botaoQ botão que instancia q, ao alcance do Java
   */
  constructor(opcoes) {
    super(opcoes);
    this.ponteP = opcoes.ponteP;
    this.ponteQ = opcoes.ponteQ;
    this.botaoP = opcoes.botaoP;
    this.botaoQ = opcoes.botaoQ;
  }

  atualizarPuzzle(toquesJava, toquesMatematica) {
    this.#segurarNew(this.ponteP, this.botaoP, toquesMatematica.has("botao-p"));
    this.#segurarNew(this.ponteQ, this.botaoQ, toquesJava.has("botao-q"));

    // Os dois já atravessaram. As portas ficam abertas mesmo que saiam do botão.
    const juntos = toquesJava.has("chegada") && toquesMatematica.has("chegada");
    if (juntos && !this.#exameCriado) this.#exameCriado = true;
    return this.#exameCriado;
  }

  #segurarNew(ponte, botao, premido) {
    definirAtivo(ponte, premido);
    this.pintarBotao(botao, premido);
  }
}
