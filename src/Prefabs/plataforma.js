import { criarRetangulo } from "../Materials/retangulo.js";

// Prefab de plataforma, como na ficha 2. A tag serve ao salto da ficha 5.
export function criarPlataforma(nome, x, y, largura, altura, cor = 0xd9d3c7) {
  const plataforma = criarRetangulo(largura, altura, cor);
  plataforma.name = nome;
  plataforma.position.set(x, y, 0);
  plataforma.userData.tag = "platform";
  return plataforma;
}
