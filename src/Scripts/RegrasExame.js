import { definirAtivo } from "./Physics.js";
import { Regras } from "./Regras.js";

/**
 * Puzzle do Exame: cada um segura o `new` da ponte do outro, e o exame
 * só nasce com os dois em cima de `implements TrabalhoDeGrupo`.
 */
export class RegrasExame extends Regras {
  #exameCriado = false;

  /**
   * @param {object} opcoes opções de Regras, mais estas:
   * @param {THREE.Object3D} opcoes.ponteP ponte do Java
   * @param {THREE.Object3D} opcoes.ponteQ ponte da Matemática
   * @param {THREE.Object3D} opcoes.barreira fim do corredor do Java
   * @param {THREE.Mesh} opcoes.botaoP botão que instancia p, ao alcance da Matemática
   * @param {THREE.Mesh} opcoes.botaoQ botão que instancia q, ao alcance do Java
   * @param {THREE.Mesh} opcoes.botaoGrupo botão `implements TrabalhoDeGrupo`
   */
  constructor(opcoes) {
    super(opcoes);
    Object.assign(this, {
      ponteP: opcoes.ponteP,
      ponteQ: opcoes.ponteQ,
      barreira: opcoes.barreira,
      botaoP: opcoes.botaoP,
      botaoQ: opcoes.botaoQ,
      botaoGrupo: opcoes.botaoGrupo,
    });
    this.textoP = document.querySelector("#refP");
    this.textoQ = document.querySelector("#refQ");
    this.textoExame = document.querySelector("#refExame");
  }

  atualizarPuzzle(toquesJava, toquesMatematica) {
    this.#segurarNew("p", this.ponteP, this.botaoP, this.textoP, toquesMatematica.has("botao-p"));
    this.#segurarNew("q", this.ponteQ, this.botaoQ, this.textoQ, toquesJava.has("botao-q"));

    // O Java só desce depois de ela passar. Se descesse antes, ninguém
    // podia voltar a segurar q, e a Matemática ficava presa do outro lado.
    definirAtivo(this.barreira, !toquesMatematica.has("chegada"));

    const grupoCompleto = toquesJava.has("botao-grupo") && toquesMatematica.has("botao-grupo");
    this.pintarBotao(this.botaoGrupo, grupoCompleto);

    // Ao contrário das pontes, o exame não volta a null: os dois têm de sair
    // do botão para entrarem nas portas.
    if (grupoCompleto && !this.#exameCriado) {
      this.#exameCriado = true;
      this.textoExame.textContent = "exame = new Exame()";
      this.textoExame.classList.add("instanciada");
    }
    return this.#exameCriado;
  }

  #segurarNew(nome, ponte, botao, texto, premido) {
    definirAtivo(ponte, premido);
    this.pintarBotao(botao, premido);
    texto.textContent = premido ? `${nome} = new Ponte()` : `${nome} = null`;
    texto.classList.toggle("instanciada", premido);
  }
}
