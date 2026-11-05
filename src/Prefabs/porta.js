import { carregarTextura, criarSprite } from "../Materials/sprite.js";
import { criarZona } from "./zona.js";

const TILES = "assets/Sprites/Tiles";

/**
 * Prefab de porta: um sensor com duas imagens, em baixo e em cima, e uma bandeira
 * da cor da personagem. Começa fechada e sem efeito no jogo.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {string} nome nome do objeto na hierarquia
 * @param {number} x centro horizontal
 * @param {number} y centro vertical
 * @param {string} tag "porta-java" ou "porta-matematica"
 * @param {string} bandeira "flagRed" ou "flagGreen"
 * @returns {Promise<THREE.Mesh>} porta com collider sensor
 */
export async function criarPorta(fisica, nome, x, y, tag, bandeira) {
  const porta = criarZona(fisica, nome, x, y, 1, 1.4, 0xffffff, tag);
  porta.material.visible = false; // só se veem as imagens
  porta.userData.collider.setEnabled(false);

  const baixo = await criarSprite(`${TILES}/door_closedMid.png`);
  baixo.position.set(0, -0.35, 0.1);
  const cima = await criarSprite(`${TILES}/door_closedTop.png`);
  cima.position.set(0, 0.35, 0.1);
  const marca = await criarSprite(`assets/Sprites/Objects/${bandeira}.png`);
  marca.position.set(0.6, -0.35, 0.1);
  porta.add(baixo, cima, marca);

  const baixoAberta = await carregarTextura(`${TILES}/door_openMid.png`);
  const cimaAberta = await carregarTextura(`${TILES}/door_openTop.png`);

  // Só muda o aspeto. O collider é ligado pelo script Regras, ao abrir as portas.
  porta.userData.mostrarAberta = () => {
    baixo.material.map = baixoAberta;
    cima.material.map = cimaAberta;
  };
  return porta;
}
