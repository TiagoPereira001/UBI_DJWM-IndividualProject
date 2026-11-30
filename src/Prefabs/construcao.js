import { criarRetangulo } from "../Materials/retangulo.js";
import { addBoxCollider, definirAtivo } from "../Scripts/Physics.js";
import { criarPlataforma } from "./plataforma.js";
import { criarElemento, criarZona } from "./zona.js";

const ALTURA = 0.4;
const GROSSO_LAJE = 0.55;
const IMAGEM_LASER = "assets/Sprites/Tiles/laserYellowVertical.png";
const IMAGEM_PONTE = "assets/Sprites/Tiles/beamNarrow.png";

// Colunas do templo. A fenda entre duas colunas é estreita, para uma queda
// mesmo lenta cair na laje de baixo, que começa logo a seguir.
const COLUNAS = [
  [-7.75, 4.91],
  [-2.58, 4.91],
  [2.58, 4.91],
  [7.74, 4.92],
];
const ANDARES_TEMPLO = [4.8, 3.3, 1.8, 0.3, -1.2, -2.7, -4.2];

/**
 * Enche o ecrã de lajes alternadas, no desenho de um templo.
 * Nos andares pares há pedra na 1.ª e na 3.ª coluna. Nos ímpares, na 2.ª e na 4.ª.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} chao grupo Ground
 * @param {Set<string>} [saltar] células "andar_coluna" que este nível não coloca
 * @returns {Promise<void>}
 */
export async function montarTemplo(fisica, chao, saltar = new Set()) {
  for (let andar = 0; andar < ANDARES_TEMPLO.length; andar++) {
    const colunas = andar % 2 === 0 ? [0, 2] : [1, 3];
    for (const indice of colunas) {
      if (saltar.has(`${andar}_${indice}`)) continue;
      const [x, largura] = COLUNAS[indice];
      await macico(fisica, chao, `Laje${andar}_${indice}`, x, ANDARES_TEMPLO[andar], largura, GROSSO_LAJE);
    }
  }
}

// Um salto a correr cobre cerca de 3,1 a partir da beira. O degrau tem 3,8
// de largura e fica a 0,8 do anterior, para sobrar chão depois da aterragem.
export const LARGURA_DEGRAU = 3.8;
export const PASSO_DEGRAU = 4.6;
export const SUBIDA_DEGRAU = 0.4;

/**
 * Bloco cujo topo fica na superfície pedida. A altura é sempre 0,4,
 * para um salto de um degrau chegar ao seguinte e um buraco largo não.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} chao grupo Ground
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie altura do topo onde se pisa
 * @param {number} largura largura do bloco
 * @returns {Promise<THREE.Mesh>} bloco com collider
 */
export async function bloco(fisica, chao, nome, x, superficie, largura) {
  const peca = await criarPlataforma(nome, x, superficie - ALTURA / 2, largura, ALTURA);
  chao.add(peca);
  addBoxCollider(fisica, peca);
  return peca;
}

/**
 * Laje grossa. A superfície é onde se pisa e a pedra desce a partir daí,
 * para o nível parecer um templo e não uma linha de chão.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} chao grupo Ground
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie topo onde se pisa
 * @param {number} largura largura da laje
 * @param {number} [profundidade] quanto a pedra desce
 * @returns {Promise<THREE.Mesh>} laje com collider
 */
export async function macico(fisica, chao, nome, x, superficie, largura, profundidade = 0.7) {
  const peca = await criarPlataforma(nome, x, superficie - profundidade / 2, largura, profundidade);
  chao.add(peca);
  addBoxCollider(fisica, peca);
  return peca;
}

/**
 * Escada de blocos separados. Cada degrau sobe 0,4 e o salto a correr
 * cai no seguinte. Não dá para subir a andar, nem para saltar dois de uma vez
 * sem cair no poço.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} chao grupo Ground
 * @param {string} prefixo prefixo do nome de cada degrau
 * @param {number} x centro do primeiro degrau
 * @param {number} superficie topo do primeiro degrau
 * @param {number} passos número de degraus
 * @param {number} [sentido] 1 para a direita, -1 para a esquerda
 * @returns {Promise<THREE.Mesh[]>} degraus, do mais baixo ao mais alto
 */
export async function escada(fisica, chao, prefixo, x, superficie, passos, sentido = 1) {
  const degraus = [];
  for (let i = 0; i < passos; i++) {
    degraus.push(
      await bloco(
        fisica,
        chao,
        `${prefixo}${i}`,
        x + sentido * i * PASSO_DEGRAU,
        superficie + i * SUBIDA_DEGRAU,
        LARGURA_DEGRAU,
      ),
    );
  }
  return degraus;
}

/**
 * Um poço em cada intervalo de uma escada, para quem falha o salto cair nele.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome prefixo do nome
 * @param {number} x centro do primeiro degrau
 * @param {number} superficie topo do primeiro degrau
 * @param {number} passos número de degraus da escada
 * @param {"fogo"|"agua"} elemento elemento do poço
 * @param {number} [sentido] 1 para a direita, -1 para a esquerda
 * @returns {Promise<THREE.Mesh[]>} poços
 */
export async function pocosDaEscada(fisica, mundo, nome, x, superficie, passos, elemento, sentido = 1) {
  const folga = PASSO_DEGRAU - LARGURA_DEGRAU;
  const pocos = [];
  for (let i = 0; i < passos - 1; i++) {
    const beira = x + sentido * (i * PASSO_DEGRAU + LARGURA_DEGRAU / 2);
    const centro = beira + sentido * (folga / 2);
    pocos.push(
      await poco(
        fisica,
        mundo,
        `${nome}${i}`,
        centro,
        superficie + i * SUBIDA_DEGRAU,
        folga * 0.75,
        elemento,
      ),
    );
  }
  return pocos;
}

/**
 * Poço no intervalo entre dois blocos. O topo fica abaixo do arco do salto,
 * para um salto certo passar e uma queda entrar.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie topo do bloco de onde se salta
 * @param {number} largura largura do poço
 * @param {"fogo"|"agua"} elemento elemento, que é também a tag
 * @returns {Promise<THREE.Mesh>} poço
 */
export async function poco(fisica, mundo, nome, x, superficie, largura, elemento) {
  const altura = 0.85;
  const topo = superficie - 0.7;
  const pocoElemento = await criarElemento(fisica, nome, x, topo - altura / 2, largura, altura, elemento);
  mundo.add(pocoElemento);
  return pocoElemento;
}

/**
 * Faixa de fogo ou água em cima de um bloco. Quem pode pisar esse elemento atravessa.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie topo do bloco
 * @param {number} largura largura da faixa
 * @param {"fogo"|"agua"} elemento elemento, que é também a tag
 * @returns {Promise<THREE.Mesh>} faixa
 */
export async function faixa(fisica, mundo, nome, x, superficie, largura, elemento) {
  const altura = 0.28;
  const faixaElemento = await criarElemento(
    fisica,
    nome,
    x,
    superficie + altura / 2 - 0.02,
    largura,
    altura,
    elemento,
  );
  mundo.add(faixaElemento);
  return faixaElemento;
}

/** Paredes dos lados e um abismo no fundo, que mata quem cai da escada. */
export async function limites(fisica, chao, mundo) {
  const paredes = await Promise.all([
    criarPlataforma("ParedeEsquerda", -10.85, 0, 0.3, 14),
    criarPlataforma("ParedeDireita", 10.85, 0, 0.3, 14),
  ]);
  chao.add(...paredes);
  for (const parede of paredes) addBoxCollider(fisica, parede);

  const abismo = criarZona(fisica, "Abismo", 0, -6.4, 22, 0.6, 0x0b0d12, "vazio");
  mundo.add(abismo);

  const base = criarRetangulo(24, 2, 0x14171d);
  base.position.set(0, -7.2, 1.2);
  mundo.add(base);
}

/**
 * Muro que corta um corredor. A tag não é platform, para não servir de chão.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie topo do bloco onde o muro assenta
 * @returns {Promise<THREE.Mesh>} muro, ainda ligado
 */
export async function muro(fisica, mundo, nome, x, superficie) {
  const altura = 1.7;
  const peca = await criarPlataforma(nome, x, superficie + altura / 2, 0.28, altura, IMAGEM_LASER, 1, altura / 0.7);
  peca.userData.tag = "portao";
  mundo.add(peca);
  addBoxCollider(fisica, peca);
  return peca;
}

/**
 * Ponte que começa desligada. O topo coincide com os blocos dos dois lados.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie topo onde se pisa
 * @param {number} largura largura da ponte
 * @returns {Promise<THREE.Mesh>} ponte desligada
 */
export async function ponteInicial(fisica, mundo, nome, x, superficie, largura) {
  const peca = await criarPlataforma(
    nome,
    x,
    superficie - ALTURA / 2,
    largura,
    ALTURA,
    IMAGEM_PONTE,
    largura / 0.7,
    1,
  );
  mundo.add(peca);
  addBoxCollider(fisica, peca);
  definirAtivo(peca, false);
  return peca;
}

/** Buraco null por baixo de uma ponte. Quem pisa a ponte não lhe toca. Quem cai, sim. */
export function buraco(fisica, mundo, nome, x, superficie, largura) {
  const altura = 0.7;
  const topo = superficie - 0.6;
  const vazio = criarZona(fisica, nome, x, topo - altura / 2, largura, altura, 0x0b0d12, "vazio");
  // O buraco já se lê pela laje em falta. O retângulo preto parecia mais uma plataforma.
  vazio.visible = false;
  mundo.add(vazio);
  return vazio;
}
