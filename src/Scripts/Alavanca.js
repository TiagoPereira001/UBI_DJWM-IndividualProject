import { criarZona } from "../Prefabs/zona.js";
import { definirAtivo, percorrerIntersecoes } from "./Physics.js";
import { tocar } from "./Sons.js";

/**
 * Alavanca no chão. O primeiro a pisá-la abre o alvo, e fica aberta.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie topo do chão
 * @param {string} tag etiqueta lida por Alavanca
 * @returns {THREE.Mesh} alavanca com sensor
 */
export function criarAlavanca(fisica, mundo, nome, x, superficie, tag) {
  const alavanca = criarZona(fisica, nome, x, superficie + 0.45, 0.28, 0.9, 0xf0d98a, tag);
  alavanca.position.z = 1.3;
  mundo.add(alavanca);
  return alavanca;
}

/**
 * Lê o sensor da alavanca e, uma vez, desliga o muro ou a ponte associada.
 */
export class Alavanca {
  usada = false;

  /**
   * @param {object} opcoes
   * @param {RAPIER.World} opcoes.fisica mundo da física
   * @param {THREE.Object3D[]} opcoes.pessoas quem pode puxar a alavanca
   * @param {string} opcoes.tag etiqueta do sensor
   * @param {THREE.Object3D} opcoes.alvo o que a alavanca abre
   * @param {THREE.Object3D} opcoes.alavanca o sensor, para mudar de cor
   */
  constructor({ fisica, pessoas, tag, alvo, alavanca }) {
    this.fisica = fisica;
    this.pessoas = pessoas;
    this.tag = tag;
    this.alvo = alvo;
    this.alavanca = alavanca;
  }

  fixedUpdate() {
    if (this.usada) return;
    const pisada = this.pessoas.some((pessoa) => this.#toca(pessoa));
    if (!pisada) return;
    this.usada = true;
    definirAtivo(this.alvo, false);
    this.alavanca.material.color.set(0x2a9d8f);
    tocar("botao");
  }

  #toca(pessoa) {
    let achou = false;
    percorrerIntersecoes(this.fisica, pessoa, (outro) => {
      if (outro.userData.tag === this.tag) achou = true;
    });
    return achou;
  }
}
