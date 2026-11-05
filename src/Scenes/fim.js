import "./menu.css";
import { SceneManager } from "../Scripts/SceneManager.js";

document.querySelector("#btnRepetir").addEventListener("click", () => {
  SceneManager.loadScene("level1");
});
