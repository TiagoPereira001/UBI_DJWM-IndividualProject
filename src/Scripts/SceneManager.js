// Cada cena do jogo é uma página HTML, como na ficha 3.
export const SceneManager = {
  loadScene(nome) {
    window.location.href = `${nome}.html`;
  },
};
