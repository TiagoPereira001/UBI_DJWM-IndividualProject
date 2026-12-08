// Base do Input.js da ficha 3. Aqui há duas personagens no mesmo teclado:
// o Java usa A, D e W. A Matemática usa as setas.
const teclas = new Set();

window.addEventListener("keydown", (evento) => {
  teclas.add(evento.code);
  // As setas não devem fazer a página andar. O espaço fica livre: o jogo não o usa
  // e os botões da pausa e das perguntas carregam-se com ele.
  if (evento.code.startsWith("Arrow")) {
    evento.preventDefault();
  }
});
window.addEventListener("keyup", (evento) => teclas.delete(evento.code));
window.addEventListener("blur", () => teclas.clear()); // a janela perdeu o foco

// true se alguma destas teclas estiver em baixo.
function premida(...codigos) {
  return codigos.some((codigo) => teclas.has(codigo));
}

export const Input = {
  /**
   * Direção que a personagem pede: -1 esquerda, 1 direita, 0 parada (ou as duas teclas).
   * @param {string} eixo "Java" ou "Matematica"
   * @returns {number} -1, 0 ou 1
   */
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

  /**
   * Diz se a tecla de salto da personagem está em baixo.
   * @param {string} botao "JumpJava" ou "JumpMatematica"
   * @returns {boolean} true enquanto o botão estiver premido
   */
  getButton(botao) {
    if (botao === "JumpJava") return premida("KeyW");
    if (botao === "JumpMatematica") return premida("ArrowUp");
    return false;
  },
};
