import { definirAtivo } from "./Physics.js";
import { Regras } from "./Regras.js";
import { ScoreManager } from "./ScoreManager.js";

const TOTAL_FICHAS = 3;

/**
 * Puzzle das Aulas: o portão só abre enquanto a Matemática segura `submeterTPC()`,
 * e as portas só abrem com as três fichas `classes`.
 */
export class RegrasAulas extends Regras {
  /**
   * @param {object} opcoes opções de Regras, mais estas:
   * @param {THREE.Mesh} opcoes.botaoTPC botão `submeterTPC()`
   * @param {THREE.Object3D} opcoes.portao portão do corredor do Java
   */
  constructor(opcoes) {
    super(opcoes);
    this.botaoTPC = opcoes.botaoTPC;
    this.portao = opcoes.portao;
  }

  atualizarPuzzle(toquesJava, toquesMatematica) {
    const tpcSubmetido = toquesMatematica.has("botao-tpc");
    this.pintarBotao(this.botaoTPC, tpcSubmetido);
    definirAtivo(this.portao, !tpcSubmetido);

    return ScoreManager.getPoints() >= TOTAL_FICHAS;
  }
}
