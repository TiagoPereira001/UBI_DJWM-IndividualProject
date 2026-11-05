import * as THREE from "three";

// Píxeis do canvas por cada letra: mais píxeis dão texto mais nítido.
const PIXEIS_ALTURA = 64;

/**
 * Cria um texto dentro do mundo do jogo, desenhado num canvas e aplicado a um plano.
 * O canvas é medido a partir do texto, para frases longas não ficarem cortadas.
 *
 * @param {string} texto texto a mostrar
 * @param {number} x posição horizontal do centro
 * @param {number} y posição vertical do centro
 * @param {number} [altura] altura da letra em unidades do mundo
 * @param {string} [cor] cor do texto em CSS
 * @returns {THREE.Mesh} plano com o texto
 */
export function criarRotulo(texto, x, y, altura = 0.32, cor = "#f3efe6") {
  const fonte = `${PIXEIS_ALTURA}px ui-monospace, Menlo, Consolas, monospace`;

  const canvas = document.createElement("canvas");
  const contexto = canvas.getContext("2d");
  contexto.font = fonte;
  canvas.width = Math.ceil(contexto.measureText(texto).width) + 16;
  canvas.height = Math.ceil(PIXEIS_ALTURA * 1.3);

  // Mudar o tamanho do canvas limpa o estado do contexto: a fonte tem de ser reposta.
  contexto.font = fonte;
  contexto.fillStyle = cor;
  contexto.textAlign = "center";
  contexto.textBaseline = "middle";
  // Um contorno escuro mantém o texto legível por cima das fotografias.
  contexto.lineWidth = 10;
  contexto.strokeStyle = "#14171d";
  contexto.strokeText(texto, canvas.width / 2, canvas.height / 2);
  contexto.fillText(texto, canvas.width / 2, canvas.height / 2);

  const textura = new THREE.CanvasTexture(canvas);
  textura.colorSpace = THREE.SRGBColorSpace; // cores corretas, como no criarSprite da ficha 2

  const alturaPlano = altura * 1.3;
  const larguraPlano = alturaPlano * (canvas.width / canvas.height);
  const malha = new THREE.Mesh(
    new THREE.PlaneGeometry(larguraPlano, alturaPlano),
    new THREE.MeshBasicMaterial({ map: textura, transparent: true }),
  );
  malha.position.set(x, y, 3); // z = 3: à frente das personagens
  return malha;
}
