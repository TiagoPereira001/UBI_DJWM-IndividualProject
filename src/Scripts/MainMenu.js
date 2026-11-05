import { SceneManager } from "./SceneManager.js";

/**
 * Script do menu principal (ficha 3). Muda-se o nível inicial só em levelToLoad.
 * O menu não tem ciclo de jogo, por isso não há start nem update.
 */
export class MainMenu {
  levelToLoad = "level1";

  // O ScoreManager repõe a contagem ao início de cada nível.
  newGame() {
    SceneManager.loadScene(this.levelToLoad);
  }
}
