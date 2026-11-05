import { Input } from "./Input.js";
import { percorrerContactos } from "./Physics.js";

// Movimento da ficha 3 e salto da ficha 5, sem o segundo salto:
// um salto só, para o buraco null não se atravessar no ar.
export class Player {
  #corpo;
  #horizontal = 0;
  #grounded = false;
  #jumpPressed = false;

  movementSpeed = 5;
  jumpPower = 5;

  constructor(objeto, eixo, botaoSalto) {
    this.object = objeto;
    this.object.userData.script = this;
    this.eixo = eixo;
    this.botaoSalto = botaoSalto;
  }

  start() {
    this.#corpo = this.object.userData.rigidBody;
    this.#grounded = false;
  }

  update() {
    this.#horizontal = Input.getAxis(this.eixo);
    this.#grounded = this.#estaNoChao();

    const salto = Input.getButton(this.botaoSalto);
    if (salto && !this.#jumpPressed && this.#grounded) {
      this.#corpo.applyImpulse({ x: 0, y: this.jumpPower }, true);
      this.#grounded = false;
    }
    this.#jumpPressed = salto;
  }

  fixedUpdate() {
    this.#corpo.setLinvel(
      { x: this.#horizontal * this.movementSpeed, y: this.#corpo.linvel().y },
      true,
    );
  }

  onCollisionEnter(outro) {
    if (outro.userData.tag === "platform") this.#grounded = true;
  }

  #estaNoChao() {
    let noChao = false;
    percorrerContactos(this.object.userData.physics, this.object, (outro) => {
      if (outro.userData.tag === "platform") noChao = true;
    });
    return noChao;
  }
}
