import { criarZona } from "../Prefabs/zona.js";
import { definirAtivo, percorrerIntersecoes } from "./Physics.js";
import { tocar } from "./Sons.js";

const COR_FECHADA = 0xf0d98a;
const COR_ABERTA = 0x2a9d8f;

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
  const alavanca = criarZona(fisica, nome, x, superficie + 0.45, 0.28, 0.9, COR_FECHADA, tag);
  alavanca.position.z = 1.3;
  mundo.add(alavanca);
  return alavanca;
}

/**
 * Lê o sensor da alavanca e desliga o muro associado.
 * Sem duração, fica aberto para sempre. Com duração, é um `timeout`: o muro abre
 * durante esses segundos e volta a fechar. Para a puxar outra vez é preciso sair dela.
 */
export class Alavanca {
  usada = false;
  #restante = 0;

  /**
   * @param {object} opcoes
   * @param {RAPIER.World} opcoes.fisica mundo da física
   * @param {THREE.Object3D[]} opcoes.pessoas quem pode puxar a alavanca
   * @param {string} opcoes.tag etiqueta do sensor
   * @param {THREE.Object3D} opcoes.alvo o que a alavanca abre
   * @param {THREE.Object3D} opcoes.alavanca o sensor, para mudar de cor
   * @param {number} [opcoes.duracao] segundos aberto; 0 deixa aberto para sempre
   */
  constructor({ fisica, pessoas, tag, alvo, alavanca, duracao = 0 }) {
    this.fisica = fisica;
    this.pessoas = pessoas;
    this.tag = tag;
    this.alvo = alvo;
    this.alavanca = alavanca;
    this.duracao = duracao;
    this.corFechada = alavanca.material.color.getHex(); // amarela, ou vermelha se for só do Java
  }

  // A cada passo da física: conta o timeout, ou abre o alvo se alguém pisar a alavanca.
  fixedUpdate() {
    const pisada = this.pessoas.some((pessoa) => this.#toca(pessoa));

    if (this.#restante > 0) {
      this.#restante -= this.fisica.timestep;
      if (this.#restante <= 0) {
        definirAtivo(this.alvo, true);
        this.alavanca.material.color.set(this.corFechada);
      }
      return;
    }

    // Uma alavanca com duração só volta a armar depois de a largarem.
    if (this.usada) {
      if (this.duracao > 0 && !pisada) this.usada = false;
      return;
    }
    if (!pisada) return;

    this.usada = true;
    this.#restante = this.duracao;
    definirAtivo(this.alvo, false);
    this.alavanca.material.color.set(COR_ABERTA);
    tocar("botao");
  }

  // true se esta pessoa estiver em cima do sensor da alavanca.
  #toca(pessoa) {
    let achou = false;
    percorrerIntersecoes(this.fisica, pessoa, (outro) => {
      if (outro.userData.tag === this.tag) achou = true;
    });
    return achou;
  }
}
