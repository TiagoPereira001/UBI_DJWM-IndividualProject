import { carregarTextura, criarBloco } from "../Materials/sprite.js";
import { criarZona } from "./zona.js";

const SOLTO = "assets/Sprites/Objects/buttonYellow.png";
const PREMIDO = "assets/Sprites/Objects/buttonYellow_pressed.png";
const ALTURA_SENSOR = 0.25;
const ALTURA_IMAGEM = 0.7;

/**
 * Prefab de botão: um sensor rente ao chão, com a imagem do botão por cima.
 * A imagem é filha do sensor e o script Regras troca-a quando o botão é premido.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {string} nome nome do objeto na hierarquia
 * @param {number} x centro horizontal
 * @param {number} yChao altura do topo do chão
 * @param {number} largura largura do botão
 * @param {string} tag etiqueta lida pelas regras
 * @returns {Promise<THREE.Mesh>} botão com collider sensor
 */
export async function criarBotao(fisica, nome, x, yChao, largura, tag) {
  const yCentro = yChao + ALTURA_SENSOR / 2;
  const botao = criarZona(fisica, nome, x, yCentro, largura, ALTURA_SENSOR, 0xffffff, tag);
  botao.material.visible = false; // só se vê a imagem

  const imagem = await criarBloco(SOLTO, largura, ALTURA_IMAGEM, 1, 1);
  imagem.position.set(0, (ALTURA_IMAGEM - ALTURA_SENSOR) / 2, 0.1);
  botao.add(imagem);

  botao.userData.imagem = imagem;
  botao.userData.texturaSolto = imagem.material.map;
  botao.userData.texturaPremido = await carregarTextura(PREMIDO);
  botao.userData.premido = false;
  return botao;
}
