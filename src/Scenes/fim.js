// Botões das páginas sem jogo: entre níveis, vitória, derrota, como jogar e créditos.
// Cada página só tem alguns destes botões, daí o ?. antes do addEventListener.
import "./menu.css";
import { SceneManager } from "../Scripts/SceneManager.js";
import { tocar } from "../Scripts/Sons.js";

// As páginas de sucesso indicam o som no próprio HTML, com data-som.
if (document.body.dataset.som) tocar(document.body.dataset.som);

document.querySelector("#btnExame")?.addEventListener("click", () => {
  SceneManager.loadScene("level2");
});

document.querySelector("#btnRecurso")?.addEventListener("click", () => {
  SceneManager.loadScene("level3");
});

// «Repetir a cadeira» recomeça o nível em que se morreu, não o jogo todo.
document.querySelector("#btnRepetir")?.addEventListener("click", () => {
  SceneManager.loadScene(localStorage.getItem("nivelAtual") ?? "level1");
});

document.querySelector("#btnMenu")?.addEventListener("click", () => {
  SceneManager.loadScene("index");
});
