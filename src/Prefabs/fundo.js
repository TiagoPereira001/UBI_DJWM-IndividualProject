import * as THREE from "three";
import { carregarTextura } from "../Materials/sprite.js";

// Escurece o azulejo de fundo face às plataformas sólidas para melhorar a leitura em jogo.
const FATOR_CONTRASTE_FUNDO = 0.66;

/**
 * Prefab do fundo (ficha 2). Em vez da fotografia, repete o mesmo azulejo
 * do chão, escurecido. Assim o cenário combina com as plataformas e o HUD
 * não fica por cima de uma foto cheia de pormenor.
 *
 * @param {number} [tom] cor multiplicada pelo azulejo, uma por nível
 * @returns {Promise<THREE.Group>} grupo "Background", em z = 0
 */
export async function criarFundo(tom = 0x6e675c) {
  const fundos = new THREE.Group();
  fundos.name = "Background";

  // Clone: a textura em cache também serve os blocos, e o repeat não pode ser o deles.
  const textura = (await carregarTextura("assets/Sprites/Tiles/metalCenter.png")).clone();
  textura.wrapS = THREE.RepeatWrapping;
  textura.wrapT = THREE.RepeatWrapping;
  textura.repeat.set(22, 16);
  textura.colorSpace = THREE.SRGBColorSpace;

  const corFundo = new THREE.Color(tom).multiplyScalar(FATOR_CONTRASTE_FUNDO);

  const imagem = new THREE.Mesh(
    new THREE.PlaneGeometry(46, 34),
    new THREE.MeshBasicMaterial({ map: textura, color: corFundo }),
  );
  imagem.position.set(0, 0.4, 0);
  fundos.add(imagem);
  return fundos;
}
