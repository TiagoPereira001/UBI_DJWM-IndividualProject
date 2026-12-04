import { criarRetangulo } from "../Materials/retangulo.js";
import { criarBloco } from "../Materials/sprite.js";
import { addBoxCollider } from "../Scripts/Physics.js";

/**
 * Prefab de zona: um objeto com um collider sensor (trigger, ficha 2), que deteta
 * o toque sem bloquear o movimento. O script Regras reconhece cada zona pela tag.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {string} nome nome do objeto na hierarquia
 * @param {number} x centro horizontal
 * @param {number} y centro vertical
 * @param {number} largura largura em unidades do mundo
 * @param {number} altura altura em unidades do mundo
 * @param {number} cor cor em hexadecimal
 * @param {string} tag etiqueta lida pelas regras
 * @returns {THREE.Mesh} zona com collider sensor
 */
export function criarZona(fisica, nome, x, y, largura, altura, cor, tag) {
  return prepararZona(fisica, criarRetangulo(largura, altura, cor), nome, x, y, tag);
}

/**
 * Zona de fogo ou água. A imagem repete-se ao longo da largura e mantém a proporção.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {string} nome nome do objeto na hierarquia
 * @param {number} x centro horizontal
 * @param {number} y centro vertical
 * @param {number} largura largura em unidades do mundo
 * @param {number} altura altura em unidades do mundo
 * @param {"fogo"|"agua"} elemento elemento da zona, que é também a tag
 * @returns {Promise<THREE.Mesh>} zona com collider sensor
 */
export async function criarElemento(fisica, nome, x, y, largura, altura, elemento) {
  const imagem = elemento === "fogo" ? "liquidLavaTop_mid" : "liquidWaterTop_mid";
  const bloco = await criarBloco(
    `assets/Sprites/Tiles/${imagem}.png`,
    largura,
    altura,
    largura / altura,
    1,
  );
  return prepararZona(fisica, bloco, nome, x, y, elemento);
}

// Parte comum às zonas: nome, posição, tag e collider sensor.
function prepararZona(fisica, zona, nome, x, y, tag) {
  zona.name = nome;
  zona.position.set(x, y, 0.5); // à frente do fundo e atrás das plataformas
  zona.userData.tag = tag;
  addBoxCollider(fisica, zona, 1, 1, 0, 0, true);
  return zona;
}
