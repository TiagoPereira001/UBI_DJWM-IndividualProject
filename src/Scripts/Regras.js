import { SceneManager } from "./SceneManager.js";
import { percorrerIntersecoes } from "./Physics.js";

// Regras da sala base. A ficha 2 lê sensores com intersectionPairsWith,
// porque o evento de colisão só avisa o instante em que o toque começa.
export class Regras {
  #acabou = false;

  constructor({ fisica, java, matematica, ponte, textoPonte }) {
    this.fisica = fisica;
    this.java = java;
    this.matematica = matematica;
    this.ponte = ponte;
    this.textoPonte = textoPonte;
  }

  fixedUpdate() {
    if (this.#acabou) return;

    const toquesJava = etiquetasDe(this.fisica, this.java);
    const toquesMatematica = etiquetasDe(this.fisica, this.matematica);
    const ponteAtiva = toquesMatematica.has("botao");

    this.ponte.userData.collider.setEnabled(ponteAtiva);
    this.ponte.visible = ponteAtiva;
    this.textoPonte.textContent = ponteAtiva ? "p = new Ponte()" : "p = null";

    const javaMorre = toquesJava.has("agua") || toquesJava.has("vazio");
    const matematicaMorre = toquesMatematica.has("fogo") || toquesMatematica.has("vazio");
    if (javaMorre || matematicaMorre) {
      this.#acabou = true;
      SceneManager.loadScene("derrota");
      return;
    }

    if (toquesJava.has("porta-java") && toquesMatematica.has("porta-matematica")) {
      this.#acabou = true;
      SceneManager.loadScene("vitoria");
    }
  }
}

function etiquetasDe(fisica, objeto) {
  const etiquetas = new Set();
  percorrerIntersecoes(fisica, objeto, (outro) => {
    if (outro.userData.tag) etiquetas.add(outro.userData.tag);
  });
  return etiquetas;
}
