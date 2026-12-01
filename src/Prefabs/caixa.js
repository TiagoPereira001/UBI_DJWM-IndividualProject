import { criarPlataforma } from "./plataforma.js";
import { addBoxCollider, addRigidbody } from "../Scripts/Physics.js";

/**
 * Caixa que se empurra. Corpo dinâmico, como as personagens: o contacto
 * é que a move, sem controlador à parte.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Group} mundo grupo World
 * @param {string} nome nome do objeto
 * @param {number} x centro horizontal
 * @param {number} superficie topo do chão onde a caixa assenta
 * @returns {Promise<THREE.Mesh>} caixa
 */
export async function criarCaixa(fisica, mundo, nome, x, superficie) {
  const lado = 0.7;
  const caixa = await criarPlataforma(nome, x, superficie + lado / 2, lado, lado);
  caixa.userData.tag = "caixa";
  caixa.material.color.set(0xd9a85b); // tom de madeira, para não se confundir com o chão
  mundo.add(caixa);
  const corpo = addRigidbody(fisica, caixa, 3, true);
  corpo.setLinearDamping(6);
  addBoxCollider(fisica, caixa);
  return caixa;
}
