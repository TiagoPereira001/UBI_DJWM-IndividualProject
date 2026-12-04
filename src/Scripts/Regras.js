import { definirAtivo, percorrerIntersecoes } from "./Physics.js";
import { SceneManager } from "./SceneManager.js";
import { tocar } from "./Sons.js";

// Tempo para o jogador ver quem morreu, antes do ecrã de derrota.
const ESPERA_DERROTA_MS = 500;

/**
 * Regras comuns aos dois níveis: quem morre em quê, e quando o nível acaba.
 * Cada nível estende esta classe e só escreve o seu puzzle em atualizarPuzzle.
 *
 * Os sensores leem-se com intersectionPairsWith (ficha 2), porque o evento
 * de colisão só avisa do instante em que o toque começa, e um botão precisa
 * de saber se continua premido.
 */
export class Regras {
  #acabou = false;
  #portasAbertas = false;

  /**
   * @param {object} opcoes
   * @param {RAPIER.World} opcoes.fisica mundo da física
   * @param {THREE.Object3D} opcoes.java personagem Java
   * @param {THREE.Object3D} opcoes.matematica personagem Matemática
   * @param {THREE.Object3D} opcoes.portaJava porta do Java
   * @param {THREE.Object3D} opcoes.portaMatematica porta da Matemática
   * @param {string} opcoes.cenaAtual cena a repetir em caso de derrota
   * @param {string} opcoes.proximaCena cena seguinte em caso de sucesso
   * @param {THREE.Object3D[]} [opcoes.caixas] caixas que podem ficar em cima de um botão
   */
  constructor({ fisica, java, matematica, portaJava, portaMatematica, cenaAtual, proximaCena, caixas = [] }) {
    this.fisica = fisica;
    this.java = java;
    this.matematica = matematica;
    this.portaJava = portaJava;
    this.portaMatematica = portaMatematica;
    this.cenaAtual = cenaAtual;
    this.proximaCena = proximaCena;
    this.caixas = caixas;
  }

  // Corre uma vez, quando a sala arranca.
  start() {
    // A derrota precisa de saber que nível recomeçar.
    localStorage.setItem("nivelAtual", this.cenaAtual);
  }

  /**
   * Corre a cada passo da física: lê onde cada um está, atualiza o puzzle,
   * e decide se alguém morreu ou se os dois chegaram às portas.
   */
  fixedUpdate() {
    if (this.#acabou) return;

    const toquesJava = this.#etiquetasDe(this.java);
    const toquesMatematica = this.#etiquetasDe(this.matematica);

    // Uma caixa em cima de um botão segura-o, como uma variável guarda a referência.
    const toquesCaixas = new Set();
    for (const caixa of this.caixas) {
      for (const tag of this.#etiquetasDe(caixa)) toquesCaixas.add(tag);
    }

    const devemAbrir = this.atualizarPuzzle(toquesJava, toquesMatematica, toquesCaixas);
    if (devemAbrir && !this.#portasAbertas) this.#abrirPortas();

    const javaMorre = toquesJava.has("agua") || toquesJava.has("vazio");
    const matematicaMorre = toquesMatematica.has("fogo") || toquesMatematica.has("vazio");
    if (javaMorre || matematicaMorre) {
      if (javaMorre) this.#apagar(this.java, "#marcaJava");
      if (matematicaMorre) this.#apagar(this.matematica, "#marcaMatematica");
      this.#acabou = true;
      tocar("derrota");
      window.setTimeout(() => SceneManager.loadScene("derrota"), ESPERA_DERROTA_MS);
      return;
    }

    if (toquesJava.has("porta-java") && toquesMatematica.has("porta-matematica")) {
      this.#acabou = true;
      SceneManager.loadScene(this.proximaCena);
    }
  }

  /**
   * Atualiza o puzzle do nível. As subclasses substituem este método.
   *
   * Recebe as tags das zonas onde o Java está, onde a Matemática está e onde estão
   * as caixas, como três Set<string>.
   *
   * @returns {boolean} true quando as portas devem abrir
   */
  atualizarPuzzle() {
    return true;
  }

  /**
   * A porta a abrir é desenho, não física, por isso corre no frame e não no passo fixo.
   *
   * @param {number} dt segundos desde o último frame
   */
  update(dt) {
    this.portaJava.userData.atualizar?.(dt);
    this.portaMatematica.userData.atualizar?.(dt);
  }

  /**
   * Mostra um botão premido ou solto. Só toca o som quando alguém acaba de o premir.
   *
   * @param {THREE.Mesh} botao botão criado pelo prefab
   * @param {boolean} premido true se estiver premido
   */
  pintarBotao(botao, premido) {
    if (botao.userData.premido === premido) return;
    botao.userData.premido = premido;
    botao.userData.imagem.material.map = premido
      ? botao.userData.texturaPremido
      : botao.userData.texturaSolto;
    if (premido) tocar("botao");
  }

  #abrirPortas() {
    this.#portasAbertas = true;
    for (const porta of [this.portaJava, this.portaMatematica]) {
      definirAtivo(porta, true);
      porta.userData.mostrarAberta();
    }
    tocar("portas");
  }

  // A personagem desaparece e a marca do HUD apaga-se, como pede o MAPAS.md.
  #apagar(personagem, seletorMarca) {
    personagem.visible = false;
    personagem.userData.rigidBody.setEnabled(false);
    document.querySelector(seletorMarca).classList.add("apagada");
  }

  // Devolve as tags de todas as zonas em que o objeto está a tocar neste passo.
  #etiquetasDe(objeto) {
    const etiquetas = new Set();
    percorrerIntersecoes(this.fisica, objeto, (outro) => {
      if (outro.userData.tag) etiquetas.add(outro.userData.tag);
    });
    return etiquetas;
  }
}
