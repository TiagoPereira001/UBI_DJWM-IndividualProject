import * as THREE from "three";

// 100 píxeis da imagem = 1 unidade do mundo, como na ficha 2.
export const PIXEIS_POR_UNIDADE = 100;

// Os tiles têm 70 píxeis de lado, por isso cada um ocupa 0,7 unidades.
const LADO_TILE = 0.7;

// As páginas estão em scenes/ e o public/assets fica um nível acima.
const loader = new THREE.TextureLoader().setPath("../");
const texturasCarregadas = new Map();

/**
 * Carrega uma imagem uma só vez, mesmo que vários objetos a usem.
 *
 * @param {string} caminho caminho a partir de public/
 * @returns {Promise<THREE.Texture>} textura pronta a usar
 */
export function carregarTextura(caminho) {
  if (!texturasCarregadas.has(caminho)) {
    const pedido = loader.loadAsync(caminho).then((textura) => {
      textura.colorSpace = THREE.SRGBColorSpace; // cores corretas
      return textura;
    });
    texturasCarregadas.set(caminho, pedido);
  }
  return texturasCarregadas.get(caminho);
}

/**
 * Cria um sprite como na ficha 2: um plano com a imagem, ao tamanho dela.
 *
 * @param {string} caminho caminho a partir de public/
 * @returns {Promise<THREE.Mesh>} plano com a imagem
 */
export async function criarSprite(caminho) {
  const textura = await carregarTextura(caminho);
  const largura = textura.image.width / PIXEIS_POR_UNIDADE;
  const altura = textura.image.height / PIXEIS_POR_UNIDADE;
  return new THREE.Mesh(
    new THREE.PlaneGeometry(largura, altura),
    new THREE.MeshBasicMaterial({ map: textura, transparent: true }),
  );
}

/**
 * Cria um retângulo preenchido com uma imagem repetida, para chão, perigos e pontes.
 * A textura é clonada porque cada bloco repete a imagem um número diferente de vezes.
 *
 * @param {string} caminho caminho a partir de public/
 * @param {number} largura largura em unidades do mundo
 * @param {number} altura altura em unidades do mundo
 * @param {number} [repetirX] repetições na horizontal
 * @param {number} [repetirY] repetições na vertical
 * @returns {Promise<THREE.Mesh>} plano com a imagem repetida
 */
export async function criarBloco(
  caminho,
  largura,
  altura,
  repetirX = largura / LADO_TILE,
  repetirY = altura / LADO_TILE,
) {
  const textura = (await carregarTextura(caminho)).clone();
  textura.wrapS = THREE.RepeatWrapping;
  // Na vertical só se repete quando há mais do que uma imagem. Com RepeatWrapping e uma só,
  // a orla de baixo da imagem aparecia como uma linha fina por cima das faixas.
  textura.wrapT = repetirY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  textura.repeat.set(repetirX, repetirY);
  return new THREE.Mesh(
    new THREE.PlaneGeometry(largura, altura),
    new THREE.MeshBasicMaterial({ map: textura, transparent: true }),
  );
}
