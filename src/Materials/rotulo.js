import * as THREE from "three";

// Texto desenhado no código, para a sala se ler sem imagens.
export function criarRotulo(texto, x, y, largura) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const contexto = canvas.getContext("2d");
  contexto.fillStyle = "#f3efe6";
  contexto.font = "64px sans-serif";
  contexto.textAlign = "center";
  contexto.textBaseline = "middle";
  contexto.fillText(texto, 256, 64);

  const malha = new THREE.Mesh(
    new THREE.PlaneGeometry(largura, largura * 0.25),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(canvas),
      transparent: true,
    }),
  );
  malha.position.set(x, y, 3);
  return malha;
}
