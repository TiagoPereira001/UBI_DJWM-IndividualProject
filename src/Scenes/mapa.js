// Mapa das salas (ficha 3): cada botão é uma página de nível e mostra o progresso guardado.
import "./menu.css";
import { SceneManager } from "../Scripts/SceneManager.js";

// Lista de salas concluídas, gravada em fim.js quando se acaba a sala 2 de um nível.
const concluidas = new Set(JSON.parse(localStorage.getItem("salasConcluidas") ?? "[]"));
for (const botao of document.querySelectorAll("#mapa button[data-sala]")) {
  if (!concluidas.has(botao.dataset.sala)) continue;
  botao.classList.add("concluida");
  const estado = botao.querySelector(".no-estado");
  if (estado) estado.textContent = "✓";
}

document.querySelector("#btnAulas").addEventListener("click", () => SceneManager.loadScene("level1"));
document.querySelector("#btnExame").addEventListener("click", () => SceneManager.loadScene("level2"));
document.querySelector("#btnRecurso").addEventListener("click", () => SceneManager.loadScene("level3"));
document.querySelector("#btnMenu").addEventListener("click", () => SceneManager.loadScene("index"));
