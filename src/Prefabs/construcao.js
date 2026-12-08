import { criarRetangulo } from "../Materials/retangulo.js";
import { addBoxCollider, addKinematicBody, definirAtivo } from "../Scripts/Physics.js";
import { criarPlataforma } from "./plataforma.js";
import { criarElemento, criarZona } from "./zona.js";

// Nota sobre a autoria: a maior parte da construção das plataformas (estas funções e
// as medidas das salas) foi feita com ajuda de IA. Depois foi revista e testada à mão.

const ALTURA = 0.4;
const GROSSO_LAJE = 0.55;
const IMAGEM_LASER = "assets/Sprites/Tiles/laserYellowVertical.png";
const IMAGEM_PONTE = "assets/Sprites/Tiles/beamNarrow.png";

// Cada sala tem dois corredores, um por metade do ecrã: o Laboratório do Java à
// esquerda e as Teóricas da Matemática à direita. Cada andar é uma laje que vai de
// uma ponta à outra, com uma abertura numa das pontas, alternada de andar para andar.
// Assim, para descer, atravessa-se o andar inteiro, em vez de cair de laje em laje.
// Entre andares há 2,3: chega para saltar uma faixa sem bater na laje de cima.
export const ANDARES = [4.6, 2.3, 0.0, -2.3];
export const SALA = -5.15; // chão da sala de baixo, partilhada pelos dois
export const PAREDE = 10.7; // face interior das paredes dos lados
export const MEIO = 0.1; // meia largura da parede do meio
export const ABERTURA = 1.5; // largura do buraco por onde se desce

/**
 * Laje entre duas posições x. A superfície é a parte de cima, onde se pisa.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} chao grupo Ground
 * @param {string} nome nome do objeto
 * @param {number} xA ponta esquerda
 * @param {number} xB ponta direita
 * @param {number} superficie topo onde se pisa
 * @returns {Promise<THREE.Mesh>} laje com collider
 */
export function laje(fisica, chao, nome, xA, xB, superficie) {
  return macico(fisica, chao, nome, (xA + xB) / 2, superficie, xB - xA, GROSSO_LAJE);
}

/**
 * Andar de um corredor: laje que enche a sua metade do ecrã, menos a abertura.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} chao grupo Ground
 * @param {string} nome nome do objeto
 * @param {-1|1} lado -1 para o Laboratório (Java, à esquerda), 1 para as Teóricas (Matemática)
 * @param {number} superficie topo onde se pisa
 * @param {"dentro"|"fora"|null} abertura ponta por onde se desce: junto à parede do meio,
 *   junto à parede de fora, ou nenhuma
 * @param {number} [fora] distância da ponta de fora ao centro (menos de PAREDE junto a um poço)
 * @returns {Promise<THREE.Mesh>} laje com collider
 */
export function andar(fisica, chao, nome, lado, superficie, abertura, fora = PAREDE) {
  let dentro = MEIO;
  if (abertura === "dentro") dentro += ABERTURA;
  if (abertura === "fora") fora -= ABERTURA;
  const [xA, xB] = lado < 0 ? [-fora, -dentro] : [dentro, fora];
  return laje(fisica, chao, nome, xA, xB, superficie);
}

/**
 * Laje grossa. A superfície é onde se pisa e a pedra desce a partir daí,
 * para o chão ter espessura e não parecer só uma linha.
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
 * Parede do meio, entre o Laboratório e as Teóricas. Acaba acima da sala de baixo,
 * onde os dois se encontram.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} chao grupo Ground
 * @param {number} [base] altura onde a parede acaba, em baixo
 * @returns {Promise<THREE.Mesh>} parede com collider
 */
export async function divisoria(fisica, chao, base = SALA + 1.05) {
  const topo = 7;
  const peca = await criarPlataforma("ParedeMeio", 0, (base + topo) / 2, MEIO * 2, topo - base);
  chao.add(peca);
  addBoxCollider(fisica, peca);
  return peca;
}

/**
 * Batente baixo no chão. Pára uma caixa empurrada, mas as personagens saltam-no.
 * Serve para a caixa ficar em cima do botão e não passar dele.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} chao grupo Ground
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie topo do chão
 * @returns {Promise<THREE.Mesh>} batente com collider
 */
export function batente(fisica, chao, nome, x, superficie) {
  return macico(fisica, chao, nome, x, superficie + 0.4, 0.35, 0.4);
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

/** Paredes dos lados e um abismo no fundo, que mata quem cai. */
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
 * Muro que corta um corredor, do chão até à laje de cima.
 * A tag não é platform, para não servir de chão.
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

/**
 * Plataforma do elevador, ainda `null`. O corpo é cinemático: é o código que lhe dá
 * a posição (script Elevador) e ela empurra quem estiver em cima.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie altura da primeira paragem
 * @param {number} largura largura da plataforma
 * @returns {Promise<THREE.Mesh>} plataforma desligada
 */
export async function plataformaElevador(fisica, mundo, nome, x, superficie, largura) {
  const peca = await criarPlataforma(nome, x, superficie - ALTURA / 2, largura, ALTURA, IMAGEM_PONTE, largura / 0.7, 1);
  mundo.add(peca);
  addKinematicBody(fisica, peca);
  addBoxCollider(fisica, peca);
  definirAtivo(peca, false);
  return peca;
}

/**
 * Tampa de um alçapão: um bocado de chão que existe até uma alavanca o abrir.
 * Tem o desenho da ponte, para se ver que não é pedra e que pode desaparecer.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome nome do objeto
 * @param {number} xA ponta esquerda
 * @param {number} xB ponta direita
 * @param {number} superficie topo onde se pisa
 * @returns {Promise<THREE.Mesh>} tampa ligada
 */
export async function tampa(fisica, mundo, nome, xA, xB, superficie) {
  const peca = await ponteInicial(fisica, mundo, nome, (xA + xB) / 2, superficie, xB - xA);
  definirAtivo(peca, true);
  return peca;
}

/**
 * Buraco null por baixo de uma ponte. Quem pisa a ponte não lhe toca. Quem cai, sim.
 * O sensor é fino e fica logo abaixo do chão, para quem salta no andar de baixo não lhe chegar.
 * Enquanto a ponte é null, uma faixa vermelha avisa que ali não é uma abertura para descer.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie topo do chão
 * @param {number} largura largura do buraco
 * @param {THREE.Object3D} ponte ponte que tapa este buraco
 * @returns {THREE.Mesh} sensor do buraco
 */
export function buraco(fisica, mundo, nome, x, superficie, largura, ponte) {
  const altura = 0.2;
  const topo = superficie - 0.45;
  const vazio = criarZona(fisica, nome, x, topo - altura / 2, largura, altura, 0x0b0d12, "vazio");
  vazio.visible = false; // o sensor não se vê, quem avisa é a faixa
  mundo.add(vazio);

  // Faixa à altura da laje, atrás da ponte. A ponte tem partes transparentes, por isso a faixa
  // não chega a ficar tapada: antes de cada desenho fica invisível se a ponte existir.
  const aviso = criarRetangulo(largura, GROSSO_LAJE, 0x7a1f2b);
  aviso.name = `${nome}Aviso`;
  aviso.position.set(x, superficie - GROSSO_LAJE / 2, 0.5);
  aviso.material.transparent = true;
  aviso.onBeforeRender = () => {
    aviso.material.opacity = ponte.visible ? 0 : 0.55;
  };
  mundo.add(aviso);
  return vazio;
}
