import { criarZona } from "../Prefabs/zona.js";
import { definirAtivo, percorrerIntersecoes } from "./Physics.js";
import { SceneManager } from "./SceneManager.js";
import { tocar } from "./Sons.js";

/**
 * Placa no chão que abre uma pergunta. A resposta certa desliga um muro.
 * O painel é HTML, como o menu e a pausa das fichas 3 e 4. Enquanto está
 * aberto, Nivel.js trata `parado` como a pausa: o jogo não avança.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie topo do bloco onde a placa assenta
 * @param {string} tag etiqueta lida por Desafio
 * @param {number} cor cor da placa
 * @param {number} [largura] largura da placa
 * @returns {THREE.Mesh} placa com sensor
 */
export function criarPlaca(fisica, mundo, nome, x, superficie, tag, cor, largura = 1.6) {
  // Faixa baixa no chão. O sensor apanha os pés sem tapar o botão nem a personagem.
  const placa = criarZona(fisica, nome, x, superficie + 0.16, largura, 0.22, cor, tag);
  placa.position.z = 1.2;
  mundo.add(placa);
  return placa;
}

/**
 * Perguntas de Matemática ou de Java. Cada uma só reage à personagem dona
 * da placa e, quando acertam, abre o muro associado.
 */
export class Desafio {
  parado = false;

  /**
   * @param {object} opcoes
   * @param {RAPIER.World} opcoes.fisica mundo da física
   * @param {THREE.Object3D} opcoes.java personagem Java
   * @param {THREE.Object3D} opcoes.matematica personagem Matemática
   * @param {object[]} opcoes.perguntas perguntas deste nível
   */
  constructor({ fisica, java, matematica, perguntas }) {
    this.fisica = fisica;
    this.java = java;
    this.matematica = matematica;
    this.perguntas = perguntas;
    this.elemento = document.querySelector("#desafio");
    this.#modal = this.elemento.querySelector(".modal");
    this.#quem = this.elemento.querySelector("#desafioQuem");
    this.#tentativas = this.elemento.querySelector("#desafioTentativas");
    this.#texto = this.elemento.querySelector("#desafioPergunta");
    this.#opcoes = this.elemento.querySelector("#desafioOpcoes");
    this.#aviso = this.elemento.querySelector("#desafioAviso");
  }

  #modal;
  #quem;
  #tentativas;
  #texto;
  #opcoes;
  #aviso;
  #aberta = null;
  #falhas = 0;

  // Procura uma placa por resolver que esteja a ser pisada pelo seu dono.
  fixedUpdate() {
    if (this.#aberta) return;

    for (const pergunta of this.perguntas) {
      if (pergunta.resolvida) continue;
      const dono = pergunta.dono === "java" ? this.java : this.matematica;
      if (this.#toca(dono, pergunta.tag)) {
        this.#abrir(pergunta);
        return;
      }
    }
  }

  // true se a pessoa estiver em cima da zona com esta tag.
  #toca(pessoa, tag) {
    let achou = false;
    percorrerIntersecoes(this.fisica, pessoa, (outro) => {
      if (outro.userData.tag === tag) achou = true;
    });
    return achou;
  }

  // Texto das tentativas: fica a vermelho depois da primeira falha.
  #atualizarTentativas() {
    this.#tentativas.textContent = this.#falhas === 0 ? "Tentativa 1 de 2" : "Última tentativa";
    this.#tentativas.classList.toggle("critico", this.#falhas > 0);
  }

  // Mostra o painel com a pergunta e um botão por opção. O jogo fica parado.
  #abrir(pergunta) {
    this.#aberta = pergunta;
    this.parado = true;

    const eJava = pergunta.dono === "java";
    this.#modal.classList.toggle("tema-java", eJava);
    this.#modal.classList.toggle("tema-matematica", !eJava);

    const icone = document.createElement("img");
    // Páginas em scenes/: o public/assets fica um nível acima.
    icone.src = eJava ? "../assets/Sprites/Icons/java.png" : "../assets/Sprites/Icons/matematica.png";
    icone.alt = "";
    this.#quem.replaceChildren(icone, document.createTextNode(eJava ? "Prova de Java" : "Prova de Matemática"));

    this.#atualizarTentativas();
    this.#texto.textContent = pergunta.pergunta;
    this.#aviso.textContent = "";
    this.#opcoes.replaceChildren();

    pergunta.opcoes.forEach((texto, indice) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.textContent = texto;
      botao.addEventListener("click", () => this.#responder(indice));
      this.#opcoes.append(botao);
    });

    this.elemento.hidden = false;
    this.#opcoes.querySelector("button").focus();
  }

  // Certa: abre o muro e fecha o painel. Errada: avisa, ou à segunda abre a derrota.
  #responder(indice) {
    const pergunta = this.#aberta;
    if (indice !== pergunta.certa) {
      this.#falhas += 1;
      tocar("derrota");
      // A primeira falha avisa. A segunda acaba a sala: têm de a repetir.
      if (this.#falhas > 1) {
        SceneManager.loadScene("derrota");
        return;
      }
      this.#atualizarTentativas();
      this.#aviso.textContent = "Mais uma e repetem a cadeira.";
      return;
    }

    pergunta.resolvida = true;
    definirAtivo(pergunta.muro, false);
    tocar("sucesso");
    this.#fechar();
  }

  // Esconde o painel e deixa o jogo continuar.
  #fechar() {
    this.#aberta = null;
    this.parado = false;
    this.elemento.hidden = true;
  }
}
