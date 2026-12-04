import { definirAtivo } from "./Physics.js";
import { Regras } from "./Regras.js";
import { ScoreManager } from "./ScoreManager.js";

/**
 * Puzzle das Aulas.
 * - Sala 1: as portas só abrem com as três fichas `classes`.
 * - Sala 2: o portão só abre enquanto `submeterTPC()` está premido, pela Matemática
 *   ou pela caixa que ela lá deixar.
 */
export class RegrasAulas extends Regras {
  /**
   * @param {object} opcoes opções de Regras, mais estas:
   * @param {number} [opcoes.fichas] fichas precisas para abrir as portas (0 na sala 2)
   * @param {THREE.Mesh} [opcoes.botaoTPC] botão `submeterTPC()`
   * @param {THREE.Object3D} [opcoes.portao] portão que o botão abre
   */
  constructor(opcoes) {
    super(opcoes);
    this.fichas = opcoes.fichas ?? 0;
    this.botaoTPC = opcoes.botaoTPC;
    this.portao = opcoes.portao;
  }

  // Substitui o método de Regras: o portão e as fichas desta sala.
  atualizarPuzzle(toquesJava, toquesMatematica, toquesCaixas) {
    if (this.botaoTPC) {
      const tpcSubmetido = toquesMatematica.has("botao-tpc") || toquesCaixas.has("botao-tpc");
      this.pintarBotao(this.botaoTPC, tpcSubmetido);
      definirAtivo(this.portao, !tpcSubmetido);
    }

    return ScoreManager.getPoints() >= this.fichas;
  }
}
