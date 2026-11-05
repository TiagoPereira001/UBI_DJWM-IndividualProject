import * as THREE from "three";
import { criarRotulo } from "../Materials/rotulo.js";
import { criarSprite } from "../Materials/sprite.js";
import { addCircleCollider } from "../Scripts/Physics.js";
import { FichaPickup } from "../Scripts/FichaPickup.js";

/**
 * Prefab da ficha `classes`, o colecionável das Aulas (a moeda da ficha 4):
 * Group, imagem, collider circular sensor e script.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {string} texto nome da classe, por exemplo "class Main"
 * @param {number} x centro horizontal
 * @param {number} y centro vertical
 * @returns {Promise<THREE.Group>} ficha pronta a colocar no mundo
 */
export async function criarFicha(fisica, texto, x, y) {
  const ficha = new THREE.Group();
  ficha.name = texto;
  ficha.position.set(x, y, 0);

  const imagem = await criarSprite("assets/Sprites/Objects/coinGold.png");
  imagem.position.z = 1.5; // à frente das plataformas e atrás das personagens
  ficha.add(imagem);

  // O collider mede o Group, por isso é criado antes de o texto entrar no Group.
  addCircleCollider(fisica, ficha, true);

  ficha.add(criarRotulo(texto, 0, 0.55, 0.24, "#f0d98a"));

  new FichaPickup(ficha);
  return ficha;
}
