import { SceneManager } from "./SceneManager.js";

export class MainMenu {
  levelToLoad = "level1";

  newGame() {
    localStorage.setItem("score", 0);
    SceneManager.loadScene(this.levelToLoad);
  }
}
