// Cena do menu principal (ficha 3): liga cada botão à sua ação.
import "./menu.css";
import { MainMenu } from "../Scripts/MainMenu.js";
import { SceneManager } from "../Scripts/SceneManager.js";

const menu = new MainMenu();
menu.levelToLoad = "level1";

const provas = [
  {
    pergunta: "Quanto é 6 × 7?",
    opcoes: ["36", "42", "48", "56"],
    certa: 1,
    erro: "Conta errada. A sala não abre.",
  },
  {
    pergunta: "Em Java, o que cria um objeto novo?",
    opcoes: ["null", "new", "return"],
    certa: 1,
    erro: "Essa escolha não abre a sala.",
  },
];

let passo = 0;
const entrada = document.querySelector("#entrada");
const prova = document.querySelector("#prova");
const pergunta = document.querySelector("#provaPergunta");
const opcoes = document.querySelector("#provaOpcoes");
const aviso = document.querySelector("#provaAviso");

document.querySelector("#btnPlay").addEventListener("click", () => {
  passo = 0;
  entrada.hidden = true;
  prova.hidden = false;
  mostrarProva();
});
document.querySelector("#btnComoJogar").addEventListener("click", () => SceneManager.loadScene("comojogar"));
document.querySelector("#btnCreditos").addEventListener("click", () => SceneManager.loadScene("creditos"));

function mostrarProva() {
  const atual = provas[passo];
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
  const atual = provas[passo];
  if (indice !== atual.certa) {
    aviso.textContent = atual.erro;
    return;
  }
  passo += 1;
  if (passo < provas.length) {
    mostrarProva();
    return;
  }
  menu.newGame();
}
