import { Input } from "./Input.js";
import { estaApoiado } from "./Physics.js";
import { tocar } from "./Sons.js";

/**
 * Script de personagem: movimento da ficha 3 e salto da ficha 5.
 *
 * Difere da ficha 5 em dois pontos, de propósito:
 * - não há segundo salto, para o buraco `null` não se atravessar no ar;
 * - o chão é consultado a cada frame e não só no onCollisionEnter. Com o evento,
 *   quem saísse da plataforma a andar continuava "no chão" e podia saltar no ar.
 */
export class Player {
  #playerRb;
  #horizontal = 0;
  #grounded = false;
  #jumpPressed = false;

  movementSpeed = 5;
  jumpPower = 5;

  /**
   * @param {THREE.Object3D} objeto personagem controlada por este script
   * @param {string} eixo eixo do Input: "Java" ou "Matematica"
   * @param {string} botaoSalto botão do Input: "JumpJava" ou "JumpMatematica"
   */
  constructor(objeto, eixo, botaoSalto) {
    this.object = objeto;
    this.object.userData.script = this;
    this.eixo = eixo;
    this.botaoSalto = botaoSalto;
  }

  start() {
    this.#playerRb = this.object.userData.rigidBody;
  }

  /**
   * O input lê-se a cada frame, para nenhuma tecla se perder.
   *
   * @param {number} dt segundos desde o último frame
   */
  update(dt) {
    this.#horizontal = Input.getAxis(this.eixo);
    this.#grounded = estaApoiado(this.object.userData.physics, this.object, "platform");

    // Só conta o instante em que a tecla foi premida, não o tempo em que fica em baixo.
    const salto = Input.getButton(this.botaoSalto);
    if (salto && !this.#jumpPressed && this.#grounded) {
      this.#playerRb.applyImpulse({ x: 0, y: this.jumpPower }, true);
      this.#grounded = false;
      tocar("salto");
    }
    this.#jumpPressed = salto;

    this.object.userData.animador.atualizar(this.#escolherAnimacao(), this.#horizontal, dt);
  }

  #escolherAnimacao() {
    if (!this.#grounded) return "jump";
    return this.#horizontal !== 0 ? "run" : "idle";
  }

  // O movimento fica no passo fixo, para ser igual em qualquer computador.
  fixedUpdate() {
    this.#handleMovement();
  }

  #handleMovement() {
    this.#playerRb.setLinvel(
      { x: this.#horizontal * this.movementSpeed, y: this.#playerRb.linvel().y },
      true,
    );
  }
}
