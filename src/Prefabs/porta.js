import * as THREE from "three";
import { criarSprite } from "../Materials/sprite.js";
import { criarZona } from "./zona.js";

const TILES = "assets/Sprites/Tiles";

/**
 * Prefab de porta: um sensor com o vão aberto ao fundo, a folha fechada à frente
 * e o ícone da personagem. Começa fechada e sem efeito no jogo.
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

  // Vão aberto fixo por trás: aparece suavemente à medida que a folha fechada recolhe.
  const abertoBaixo = await criarSprite(`${TILES}/door_openMid.png`);
  abertoBaixo.position.set(0, -0.35, 0.08);
  const abertoCima = await criarSprite(`${TILES}/door_openTop.png`);
  abertoCima.position.set(0, 0.35, 0.08);

  // Folha fechada ancorada no topo (y = 0.7) para recolher sem invadir a laje de cima nem dar pop.
  const folha = new THREE.Group();
  folha.position.set(0, 0.7, 0.12);
  const baixo = await criarSprite(`${TILES}/door_closedMid.png`);
  baixo.position.set(0, -1.05, 0);
  const cima = await criarSprite(`${TILES}/door_closedTop.png`);
  cima.position.set(0, -0.35, 0);
  folha.add(baixo, cima);

  const marca = await criarSprite(icone);
  const lado = 0.46;
  const escala = lado / Math.max(marca.geometry.parameters.width, marca.geometry.parameters.height);
  marca.scale.set(escala, escala, 1);
  marca.position.set(0.62, 0.05, 0.2);
  marca.material.color.set(cor);
  porta.add(abertoBaixo, abertoCima, folha, marca);

  let aAbrir = false;
  let progresso = 0;

  // O collider é ligado pelo script Regras. Aqui a folha fechada recolhe para cima até desaparecer.
  porta.userData.mostrarAberta = () => {
    aAbrir = true;
  };
  porta.userData.atualizar = (dt) => {
    if (!aAbrir || progresso >= 1) return;
    progresso = Math.min(1, progresso + dt / 0.35);
    const t = 1 - (1 - progresso) * (1 - progresso); // começa rápido e abranda no fim
    folha.scale.y = Math.max(0.001, 1 - t);
    baixo.material.opacity = 1 - t;
    cima.material.opacity = 1 - t;
    if (progresso === 1) {
      folha.visible = false;
    }
  };
  return porta;
}
