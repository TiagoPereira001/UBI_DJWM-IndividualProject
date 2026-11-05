// Cada cena do jogo é uma página HTML, como na ficha 3. Mudar de cena é abrir outra página.
export const SceneManager = {
  /** @param {string} nome nome da página, sem a extensão */
  loadScene(nome) {
    window.location.href = `${nome}.html`;
  },
};
