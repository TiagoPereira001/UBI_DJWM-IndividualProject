// Base do Input.js da ficha 3. Aqui há duas personagens no mesmo teclado:
// o Java usa A, D e W. A Matemática usa as setas.
const teclas = new Set();

window.addEventListener("keydown", (evento) => {
  teclas.add(evento.code);
  if (evento.code.startsWith("Arrow") || evento.code === "Space") {
    evento.preventDefault();
  }
});
window.addEventListener("keyup", (evento) => teclas.delete(evento.code));
window.addEventListener("blur", () => teclas.clear());

function premida(...codigos) {
  return codigos.some((codigo) => teclas.has(codigo));
}

export const Input = {
  // Devolve -1, 0 ou 1.
  getAxis(eixo) {
    let valor = 0;
    if (eixo === "Java") {
      if (premida("KeyA")) valor -= 1;
      if (premida("KeyD")) valor += 1;
    } else if (eixo === "Matematica") {
      if (premida("ArrowLeft")) valor -= 1;
      if (premida("ArrowRight")) valor += 1;
    }
    return valor;
  },

  // Devolve true enquanto o botão estiver premido.
  getButton(botao) {
    if (botao === "JumpJava") return premida("KeyW");
    if (botao === "JumpMatematica") return premida("ArrowUp");
    return false;
  },
};
