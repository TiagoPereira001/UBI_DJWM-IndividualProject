import { criarBloco } from "../Materials/sprite.js";

const IMAGEM_CHAO = "assets/Sprites/Tiles/metalCenter.png";

/**
 * Prefab de plataforma (ficha 2). A tag "platform" é a que o salto procura (ficha 5).
 * O collider é adicionado depois, em conjunto, como na ficha 2.
 *
 * @param {string} nome nome do objeto na hierarquia
 * @param {number} x centro horizontal
 * @param {number} y centro vertical
 * @param {number} largura largura em unidades do mundo
 * @param {number} altura altura em unidades do mundo
 * @param {string} [imagem] imagem repetida na plataforma
 * @param {number} [repetirX] repetições na horizontal
 * @param {number} [repetirY] repetições na vertical
 * @returns {Promise<THREE.Mesh>} plataforma ainda sem collider
 */
export async function criarPlataforma(
  nome,
  x,
  y,
  largura,
  altura,
  imagem = IMAGEM_CHAO,
  repetirX = undefined,
  repetirY = undefined,
) {
  const plataforma = await criarBloco(imagem, largura, altura, repetirX, repetirY);
  plataforma.name = nome;
  plataforma.position.set(x, y, 1); // z = 1: à frente do fundo, como na ficha 2
  plataforma.userData.tag = "platform";
  return plataforma;
}
