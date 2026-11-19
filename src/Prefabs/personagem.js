import RAPIER from "@dimforge/rapier2d-compat";
import * as THREE from "three";
import { AnimadorPersonagem } from "../Animation/AnimadorPersonagem.js";
import { criarSprite } from "../Materials/sprite.js";
import { addBoxCollider, addRigidbody, ignorarOutrasPersonagens } from "../Scripts/Physics.js";

// A imagem tem 0,8 x 1,1 unidades, e a caixa de colisão deve ter 0,56 x 0,9.
const AJUSTE_X = 0.7;
const AJUSTE_Y = 0.818;

// Os pés da imagem têm de coincidir com a base da caixa de colisão.
const SUBIDA_DA_IMAGEM = 0.1;

// O ícone entra depois da caixa de colisão, para ela não o medir.
const ICONES = {
  Java: { caminho: "assets/Sprites/Icons/java.png", cor: 0xd64545 },
  Matematica: { caminho: "assets/Sprites/Icons/matematica.png", cor: 0x2a9d8f },
};
const LADO_ICONE = 0.72;
const ALTURA_ICONE = 1.15;

/**
 * Prefab de personagem: Group, sprite, corpo dinâmico, collider e animador.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {string} nome nome do objeto e da pasta das imagens: "Java" ou "Matematica"
 * @param {number} x posição inicial horizontal
 * @param {number} y posição inicial vertical
 * @param {string} tag "java" ou "matematica"
 * @returns {Promise<THREE.Group>} personagem com física e animação
 */
export async function criarPersonagem(fisica, nome, x, y, tag) {
  const personagem = new THREE.Group();
  personagem.name = nome;
  personagem.userData.tag = tag;
  personagem.position.set(x, y, 2); // z = 2: à frente das plataformas, como na ficha 2

  const pasta = `assets/Sprites/Player/${nome}`;
  const sprite = await criarSprite(`${pasta}/idle.png`);
  sprite.name = `${nome}Image`;
  personagem.add(sprite);

  addRigidbody(fisica, personagem, 1, true);
  const collider = addBoxCollider(fisica, personagem, AJUSTE_X, AJUSTE_Y, 0, 0, false, 0.08);

  // A caixa é medida a partir do sprite, por isso a imagem só sobe depois.
  sprite.position.y = SUBIDA_DA_IMAGEM;

  // Sem atrito: a velocidade vem do setLinvel, e o atrito colava a personagem às paredes.
  // O Rapier faz a média com o atrito da parede, por isso a regra tem de ser a do mínimo.
  collider.setFriction(0);
  collider.setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min);
  ignorarOutrasPersonagens(collider);

  personagem.userData.animador = await AnimadorPersonagem.criar(sprite, pasta);
  personagem.userData.icone = await criarIcone(nome);
  personagem.add(personagem.userData.icone);
  return personagem;
}

// Chávena ou calculadora, por cima da cabeça. A cor distingue quem é quem.
async function criarIcone(nome) {
  const icone = await criarSprite(ICONES[nome].caminho);
  const escala = LADO_ICONE / Math.max(icone.geometry.parameters.width, icone.geometry.parameters.height);
  icone.scale.set(escala, escala, 1);
  icone.position.set(0, ALTURA_ICONE, 0.3);
  icone.material.color.set(ICONES[nome].cor);
  icone.userData.baseY = ALTURA_ICONE;
  return icone;
}
