// Cada cena do jogo é uma página HTML em scenes/, como na ficha 3.
// Mudar de cena é abrir outra página na mesma pasta (caminhos relativos).
export const SceneManager = {
  /** @param {string} nome nome da página em scenes/, sem a extensão */
  loadScene(nome) {
    window.location.href = `${nome}.html`;
  },
};
