import { carregarTextura, criarSprite } from "../Materials/sprite.js";
import { criarZona } from "./zona.js";

const TILES = "assets/Sprites/Tiles";

/**
 * Prefab de porta: um sensor com duas imagens, em baixo e em cima, e o ícone
 * da personagem. Começa fechada e sem efeito no jogo.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {string} nome nome do objeto na hierarquia
 * @param {number} x centro horizontal
 * @param {number} y centro vertical
 * @param {string} tag "porta-java" ou "porta-matematica"
 * @param {string} icone caminho da imagem que identifica a personagem
 * @param {number} cor cor da personagem, aplicada ao ícone branco
 * @returns {Promise<THREE.Mesh>} porta com collider sensor
 */
export async function criarPorta(fisica, nome, x, y, tag, icone, cor) {
  const porta = criarZona(fisica, nome, x, y, 1, 1.4, 0xffffff, tag);
  porta.material.visible = false; // só se veem as imagens
  porta.userData.collider.setEnabled(false);

  const baixo = await criarSprite(`${TILES}/door_closedMid.png`);
  baixo.position.set(0, -0.35, 0.1);
  const cima = await criarSprite(`${TILES}/door_closedTop.png`);
  cima.position.set(0, 0.35, 0.1);
  const marca = await criarSprite(icone);
  const lado = 0.46;
  const escala = lado / Math.max(marca.geometry.parameters.width, marca.geometry.parameters.height);
  marca.scale.set(escala, escala, 1);
  marca.position.set(0.62, 0.05, 0.2);
  marca.material.color.set(cor);
  porta.add(baixo, cima, marca);

  const baixoAberta = await carregarTextura(`${TILES}/door_openMid.png`);
  const cimaAberta = await carregarTextura(`${TILES}/door_openTop.png`);
  let aAbrir = false;
  let progresso = 0;

  // O collider é ligado pelo script Regras. Aqui a porta sobe até mostrar o vão.
  porta.userData.mostrarAberta = () => {
    aAbrir = true;
  };
  porta.userData.atualizar = (dt) => {
    if (!aAbrir || progresso >= 1) return;
    progresso = Math.min(1, progresso + dt / 0.4);
    const subida = progresso * progresso;
    baixo.position.y = -0.35 + subida * 1.3;
    cima.position.y = 0.35 + subida * 1.3;
    baixo.material.opacity = 1 - subida;
    cima.material.opacity = 1 - subida;
    if (progresso === 1) {
      baixo.material.map = baixoAberta;
      cima.material.map = cimaAberta;
      baixo.material.opacity = 1;
      cima.material.opacity = 1;
      baixo.position.y = -0.35;
      cima.position.y = 0.35;
    }
  };
  return porta;
}
