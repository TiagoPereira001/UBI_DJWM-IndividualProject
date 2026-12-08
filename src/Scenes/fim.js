// Botões das páginas sem jogo: entre níveis, vitória, derrota, como jogar e créditos.
// Cada página só tem alguns destes botões, daí o ?. antes do addEventListener.
import "./menu.css";
import { SceneManager } from "../Scripts/SceneManager.js";
import { tocar } from "../Scripts/Sons.js";

// As páginas de sucesso indicam o som e a sala concluída no próprio HTML.
if (document.body.dataset.som) tocar(document.body.dataset.som);

// O localStorage só guarda texto, por isso a lista vai em JSON (lida em mapa.js).
if (document.body.dataset.concluiu) {
  const concluidas = new Set(JSON.parse(localStorage.getItem("salasConcluidas") ?? "[]"));
  concluidas.add(document.body.dataset.concluiu);
  localStorage.setItem("salasConcluidas", JSON.stringify([...concluidas]));
}

document.querySelector("#btnExame")?.addEventListener("click", () => {
  SceneManager.loadScene("level2");
});

document.querySelector("#btnRecurso")?.addEventListener("click", () => {
  SceneManager.loadScene("level3");
});

document.querySelector("#btnMapa")?.addEventListener("click", () => {
  SceneManager.loadScene("mapa");
});

// «Repetir a cadeira» volta à sala onde se morreu, não ao início do jogo.
document.querySelector("#btnRepetir")?.addEventListener("click", () => {
  SceneManager.loadScene(localStorage.getItem("nivelAtual") ?? "level1");
});

document.querySelector("#btnMenu")?.addEventListener("click", () => {
  SceneManager.loadScene("index");
});
