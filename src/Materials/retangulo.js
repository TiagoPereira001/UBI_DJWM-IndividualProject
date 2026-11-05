import * as THREE from "three";

// No lugar de criarSprite da ficha 2, até haver imagens com licença.
// Um retângulo de cor é uma forma do código, não um asset.
export function criarRetangulo(largura, altura, cor) {
  return new THREE.Mesh(
    new THREE.PlaneGeometry(largura, altura),
    new THREE.MeshBasicMaterial({ color: cor }),
  );
}
