import * as THREE from "three";

/**
 * Cria um retângulo de cor sólida, para o que não precisa de imagem: os buracos `null`
 * e o bloco por baixo do chão. É uma forma do código e não um asset.
 *
 * @param {number} largura largura em unidades do mundo
 * @param {number} altura altura em unidades do mundo
 * @param {number} cor cor em hexadecimal
 * @returns {THREE.Mesh} plano pronto a colocar na cena
 */
export function criarRetangulo(largura, altura, cor) {
  return new THREE.Mesh(
    new THREE.PlaneGeometry(largura, altura),
    new THREE.MeshBasicMaterial({ color: cor }),
  );
}
