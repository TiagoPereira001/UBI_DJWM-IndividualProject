/**
 * Conta as fichas `classes` apanhadas nas Aulas e mostra-as no HUD (ficha 4).
 * Tudo é static: existe um só contador, e qualquer script o pode usar sem referência.
 */
export class ScoreManager {
  static #score = 0;
  static #scoreText;

  /**
   * Guarda o elemento do HUD. O contador só passa a usá-lo no start.
   * @param {HTMLElement} elemento texto do HUD onde aparece a contagem
   */
  constructor(elemento) {
    this.element = elemento;
  }

  // Só a sala 1 das Aulas tem fichas. Quando ela começa, a contagem volta a zero
  // (também com «Repetir a cadeira»).
  start() {
    ScoreManager.#scoreText = this.element;
    ScoreManager.reset();
  }

  /**
   * Soma pontos à contagem e atualiza o HUD.
   * @param {number} pontos quantidade a somar à contagem
   */
  static addPoints(pontos) {
    ScoreManager.#score += pontos;
    ScoreManager.#guardar();
  }

  /**
   * Devolve quantas fichas já foram apanhadas.
   * @returns {number} contagem atual
   */
  static getPoints() {
    return ScoreManager.#score;
  }

  // Põe a contagem a zero e atualiza o HUD.
  static reset() {
    ScoreManager.#score = 0;
    ScoreManager.#guardar();
  }

  // O localStorage guarda sempre texto e mantém-se ao mudar de página (ficha 3).
  static #guardar() {
    localStorage.setItem("score", ScoreManager.#score);
    ScoreManager.#scoreText.textContent = `${ScoreManager.#score}`;
    ScoreManager.#scoreText.closest("#fichas")?.classList.toggle("completo", ScoreManager.#score >= 3);
  }
}
