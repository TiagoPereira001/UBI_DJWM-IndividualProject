import "./menu.css";
import { MainMenu } from "../Scripts/MainMenu.js";

const menu = new MainMenu();
menu.levelToLoad = "level1";

document.querySelector("#btnPlay").addEventListener("click", () => menu.newGame());
