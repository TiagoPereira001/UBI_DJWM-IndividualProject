// Cena do menu principal (ficha 3): liga cada botão à sua ação.
import "./menu.css";
import { MainMenu } from "../Scripts/MainMenu.js";
import { SceneManager } from "../Scripts/SceneManager.js";

const menu = new MainMenu();
menu.levelToLoad = "level1";

document.querySelector("#btnPlay").addEventListener("click", () => menu.newGame());
document.querySelector("#btnComoJogar").addEventListener("click", () => SceneManager.loadScene("comojogar"));
document.querySelector("#btnCreditos").addEventListener("click", () => SceneManager.loadScene("creditos"));
