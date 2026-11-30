// Cena do menu principal (ficha 3): liga cada botão à sua ação e conduz a prova de acesso.
import "./menu.css";
import { SceneManager } from "../Scripts/SceneManager.js";
import { sortearPergunta } from "../Scripts/Perguntas.js";

/** Ordem da prova: uma de Matemática e uma de Java, textos sorteados a cada tentativa. */
const ORDEM = [
  { tema: "matematica", rotulo: "Matemática", erro: "Conta errada. A sala não abre." },
  { tema: "java", rotulo: "Java", erro: "Essa escolha não abre a sala." },
];

let passo = 0;
let falhas = 0;
/** @type {{ pergunta: string, opcoes: string[], certa: number } | null} */
let atual = null;

const entrada = document.querySelector("#entrada");
const prova = document.querySelector("#prova");
const etiqueta = document.querySelector("#provaEtiqueta");
const tentativas = document.querySelector("#provaTentativas");
const pergunta = document.querySelector("#provaPergunta");
const opcoes = document.querySelector("#provaOpcoes");
const aviso = document.querySelector("#provaAviso");
const btnPlay = document.querySelector("#btnPlay");

btnPlay.addEventListener("click", () => {
  passo = 0;
  falhas = 0;
  entrada.hidden = true;
  prova.hidden = false;
  mostrarProva();
});
document.querySelector("#btnComoJogar").addEventListener("click", () => SceneManager.loadScene("comojogar"));
document.querySelector("#btnCreditos").addEventListener("click", () => SceneManager.loadScene("creditos"));
document.querySelector("#btnVoltarMenu").addEventListener("click", () => {
  prova.hidden = true;
  entrada.hidden = false;
  btnPlay.focus();
});

function atualizarTentativas() {
  tentativas.textContent = falhas === 0 ? "Tentativa 1 de 2" : "Última tentativa";
}

function mostrarProva() {
  const meta = ORDEM[passo];
  atual = sortearPergunta(meta.tema);
  etiqueta.textContent = `Pergunta ${passo + 1} de ${ORDEM.length} · ${meta.rotulo}`;
  etiqueta.className = `prova-etiqueta tag-${meta.tema}`;
  atualizarTentativas();
  pergunta.textContent = atual.pergunta;
  aviso.textContent = "";
  opcoes.replaceChildren();
  atual.opcoes.forEach((texto, indice) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = texto;
    botao.addEventListener("click", () => responder(indice));
    opcoes.append(botao);
  });
  opcoes.querySelector("button").focus();
}

function responder(indice) {
  const meta = ORDEM[passo];
  if (indice !== atual.certa) {
    falhas += 1;
    if (falhas > 1) {
      passo = 0;
      falhas = 0;
      mostrarProva();
      aviso.textContent = "Duas falhas. A prova recomeça.";
      return;
    }
    atualizarTentativas();
    aviso.textContent = `${meta.erro} Mais uma e recomeçam.`;
    return;
  }
  passo += 1;
  if (passo < ORDEM.length) {
    mostrarProva();
    return;
  }
  SceneManager.loadScene("mapa");
}
