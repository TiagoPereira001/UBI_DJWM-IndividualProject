import * as THREE from "three";

/**
 * Desenha as caixas de colisão a verde (ficha 2).
 * Só entra no jogo com ?debug no endereço. Ver Nivel.js.
 */
export class PhysicsDebug {
  /**
   * Cria as linhas vazias. São preenchidas a cada frame no update.
   * @param {THREE.Scene} cena cena onde as linhas são desenhadas
   * @param {RAPIER.World} fisica mundo da física
   */
  constructor(cena, fisica) {
    this.fisica = fisica;
    this.linhas = new THREE.LineSegments(
      new THREE.BufferGeometry(),
      new THREE.LineBasicMaterial({ color: 0x00ff00 }),
    );
    this.linhas.position.z = 5; // sempre à frente de tudo
    this.linhas.frustumCulled = false;
    cena.add(this.linhas);
  }

  // A cada frame, pede ao Rapier o contorno de todos os colliders e desenha-o.
  update() {
    // O Rapier devolve [x0, y0, x1, y1, ...] e o Three.js precisa também de z.
    const { vertices } = this.fisica.debugRender();
    const posicoes = new Float32Array((vertices.length / 2) * 3);
    for (let i = 0, j = 0; i < vertices.length; i += 2, j += 3) {
      posicoes[j] = vertices[i];
      posicoes[j + 1] = vertices[i + 1];
    }
    this.linhas.geometry.setAttribute("position", new THREE.BufferAttribute(posicoes, 3));
  }
}
