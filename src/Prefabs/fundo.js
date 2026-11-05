import * as THREE from "three";
import { criarRotulo } from "../Materials/rotulo.js";
import { carregarTextura } from "../Materials/sprite.js";

/**
 * Prefab do fundo (ficha 2): uma fotografia real da UBI e o nome de cada corredor.
 * A fotografia é maior do que o ecrã, para cobrir qualquer proporção de janela,
 * e fica escurecida, para o chão e os perigos se lerem bem.
 *
 * @param {string} foto nome do ficheiro em assets/Sprites/Backgrounds
 * @param {string} nomeCima nome do corredor do Java
 * @param {string} nomeBaixo nome do corredor da Matemática
 * @returns {Promise<THREE.Group>} grupo "Background", em z = 0
 */
export async function criarFundo(foto, nomeCima, nomeBaixo) {
  const fundos = new THREE.Group();
  fundos.name = "Background";

  const textura = await carregarTextura(`assets/Sprites/Backgrounds/${foto}`);
  const imagem = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 30),
    new THREE.MeshBasicMaterial({ map: textura, color: 0x5c5c5c }),
  );
  imagem.position.set(0, 0.5, 0);

  fundos.add(imagem, criarRotulo(nomeCima, -7.7, 4, 0.3), criarRotulo(nomeBaixo, -7.7, 0, 0.3));
  return fundos;
}
