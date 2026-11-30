// Botões das páginas sem jogo: entre níveis, vitória, derrota, como jogar e créditos.
// Cada página só tem alguns destes botões, daí o ?. antes do addEventListener.
import "./menu.css";
import { SceneManager } from "../Scripts/SceneManager.js";
import { tocar } from "../Scripts/Sons.js";

// As páginas de sucesso indicam o som e a sala concluída no próprio HTML.
if (document.body.dataset.som) tocar(document.body.dataset.som);

if (document.body.dataset.concluiu) {
  try {
    const lista = JSON.parse(localStorage.getItem("salasConcluidas") ?? "[]");
    const concluidas = new Set(Array.isArray(lista) ? lista : []);
    concluidas.add(document.body.dataset.concluiu);
    localStorage.setItem("salasConcluidas", JSON.stringify([...concluidas]));
  } catch {
    // Se o storage estiver indisponível, o jogo continua normalmente.
  }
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

// «Repetir a cadeira» recomeça o nível em que se morreu, não o jogo todo.
document.querySelector("#btnRepetir")?.addEventListener("click", () => {
  SceneManager.loadScene(localStorage.getItem("nivelAtual") ?? "level1");
});

document.querySelector("#btnMenu")?.addEventListener("click", () => {
  SceneManager.loadScene("index");
});
