import { destroyObject } from "./Physics.js";
import { Player } from "./Player.js";
import { ScoreManager } from "./ScoreManager.js";
import { tocar } from "./Sons.js";

/**
 * Script da ficha `classes`, a partir do CoinPickup da ficha 4.
 * Não tem start nem update, por isso não entra na lista de scripts do nível.
 */
export class FichaPickup {
  pointToAdd = 1;

  /**
   * Liga o script à ficha, para o Physics.js o encontrar quando houver um toque.
   * @param {THREE.Object3D} objeto ficha a que o script fica ligado
   */
  constructor(objeto) {
    this.object = objeto;
    this.object.userData.script = this;
  }

  /**
   * Quando uma personagem toca na ficha: soma um ponto, toca o som e apaga a ficha.
   * @param {THREE.Object3D} outro objeto que tocou na ficha
   */
  onTriggerEnter(outro) {
    if (!(outro.userData.script instanceof Player)) return;

    ScoreManager.addPoints(this.pointToAdd);
    tocar("ficha");
    destroyObject(this.object);
  }
}
