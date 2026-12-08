import * as THREE from "three";
import RAPIER from "@dimforge/rapier2d-compat";

// Funções "Add Component" das fichas 2 e 4: ligam o Three.js (gráficos) ao Rapier (física).

// Para cada collider, guarda o objeto do Three.js a que pertence.
const objetosPorCollider = new Map();

// Grupo de colisão das personagens. No Rapier, os 16 bits de cima dizem a que grupos o
// collider pertence (grupo 2) e os 16 de baixo com quem colide: 0xfffd é todos menos o 2.
// Assim as personagens colidem com tudo, menos uma com a outra.
const GRUPO_PERSONAGENS = (0x0002 << 16) | 0xfffd;

// Guarda o collider no objeto e o objeto no mapa, para depois se saber de quem é cada toque.
function registarCollider(fisica, objeto, collider) {
  objeto.userData.collider = collider;
  objeto.userData.physics = fisica;
  objetosPorCollider.set(collider.handle, objeto);
}

/**
 * Adiciona um corpo dinâmico ao objeto (ficha 2).
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Object3D} objeto objeto gráfico
 * @param {number} [massa] massa adicional do corpo
 * @param {boolean} [trancarRotacao] impede a personagem de cair de lado
 * @returns {RAPIER.RigidBody} corpo criado
 */
export function addRigidbody(fisica, objeto, massa = 1, trancarRotacao = false) {
  const descricao = RAPIER.RigidBodyDesc.dynamic()
    .setTranslation(objeto.position.x, objeto.position.y)
    .setAdditionalMass(massa);
  if (trancarRotacao) descricao.lockRotations();

  const corpo = fisica.createRigidBody(descricao);
  objeto.userData.rigidBody = corpo;
  return corpo;
}

/**
 * Adiciona um corpo cinemático: a posição vem do código e não da gravidade.
 * As fichas só usam corpos dinâmicos e fixos. Este é só para o elevador, que tem de
 * subir sem cair e empurrar quem vai em cima. As personagens continuam dinâmicas.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Object3D} objeto objeto gráfico
 * @returns {RAPIER.RigidBody} corpo criado
 */
export function addKinematicBody(fisica, objeto) {
  const descricao = RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(
    objeto.position.x,
    objeto.position.y,
  );
  const corpo = fisica.createRigidBody(descricao);
  objeto.userData.rigidBody = corpo;
  return corpo;
}

/**
 * Adiciona uma caixa de colisão ao objeto (fichas 2 e 4).
 * Com corpo, o collider acompanha-o. Sem corpo, fica fixo no mundo.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Object3D} objeto objeto gráfico
 * @param {number} [fitX] fração da largura que a caixa ocupa
 * @param {number} [fitY] fração da altura que a caixa ocupa
 * @param {number} [offsetX] deslocamento em fração da largura
 * @param {number} [offsetY] deslocamento em fração da altura
 * @param {boolean} [isTrigger] true torna a caixa num sensor
 * @param {number} [raio] cantos redondos, para a personagem não prender nas juntas do chão
 * @returns {RAPIER.Collider} collider criado
 */
export function addBoxCollider(
  fisica,
  objeto,
  fitX = 1,
  fitY = 1,
  offsetX = 0,
  offsetY = 0,
  isTrigger = false,
  raio = 0,
) {
  const caixa = new THREE.Box3().setFromObject(objeto);
  const tamanho = caixa.getSize(new THREE.Vector3());
  const centro = caixa.getCenter(new THREE.Vector3());
  const dx = tamanho.x * offsetX;
  const dy = tamanho.y * offsetY;
  const meiaLargura = (tamanho.x / 2) * fitX;
  const meiaAltura = (tamanho.y / 2) * fitY;

  const descricao = (
    raio > 0
      ? RAPIER.ColliderDesc.roundCuboid(
          Math.max(meiaLargura - raio, 0.05),
          Math.max(meiaAltura - raio, 0.05),
          raio,
        )
      : RAPIER.ColliderDesc.cuboid(meiaLargura, meiaAltura)
  ).setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
  if (isTrigger) descricao.setSensor(true);

  const corpo = objeto.userData.rigidBody;
  let collider;
  if (corpo) {
    descricao.setTranslation(dx, dy);
    collider = fisica.createCollider(descricao, corpo);
  } else {
    descricao.setTranslation(centro.x + dx, centro.y + dy);
    collider = fisica.createCollider(descricao);
  }
  registarCollider(fisica, objeto, collider);
  return collider;
}

/**
 * Adiciona um círculo de colisão fixo ao objeto (ficha 4).
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Object3D} objeto objeto gráfico
 * @param {boolean} [isTrigger] true torna o círculo num sensor
 * @returns {RAPIER.Collider} collider criado
 */
export function addCircleCollider(fisica, objeto, isTrigger = false) {
  const caixa = new THREE.Box3().setFromObject(objeto);
  const tamanho = caixa.getSize(new THREE.Vector3());
  const centro = caixa.getCenter(new THREE.Vector3());

  const descricao = RAPIER.ColliderDesc.ball(tamanho.x / 2)
    .setTranslation(centro.x, centro.y)
    .setSensor(isTrigger)
    .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);

  const collider = fisica.createCollider(descricao);
  registarCollider(fisica, objeto, collider);
  return collider;
}

/**
 * Faz com que este collider não colida com o de outra personagem.
 * Há sítios estreitos onde os dois passam ao mesmo tempo e nenhum consegue saltar por
 * cima do outro: se colidissem, podiam ficar trancados do lado errado.
 *
 * @param {RAPIER.Collider} collider collider da personagem
 */
export function ignorarOutrasPersonagens(collider) {
  collider.setCollisionGroups(GRUPO_PERSONAGENS);
}

/**
 * Liga ou desliga um objeto com collider: o que é `null` não se vê nem se pisa.
 * É a base das pontes, dos portões e das portas.
 *
 * @param {THREE.Object3D} objeto objeto com collider
 * @param {boolean} ativo true para o objeto existir no jogo
 */
export function definirAtivo(objeto, ativo) {
  objeto.visible = ativo;
  objeto.userData.collider.setEnabled(ativo);
}

/**
 * Percorre os objetos que estão dentro de um sensor ou que têm um sensor em cima (ficha 2).
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Object3D} objeto objeto com collider
 * @param {function(THREE.Object3D): void} callback chamada para cada objeto tocado
 */
export function percorrerIntersecoes(fisica, objeto, callback) {
  const collider = objeto.userData.collider;
  if (!collider) return;
  fisica.intersectionPairsWith(collider, (outro) => {
    const objetoOutro = objetosPorCollider.get(outro.handle);
    if (objetoOutro) callback(objetoOutro);
  });
}

/**
 * Indica se o objeto está apoiado em cima de algo com esta tag.
 * A direção do contacto (normal) é o que separa o chão de uma parede: uma parede
 * empurra para o lado, o chão empurra para cima. Sem isto, dava para saltar da parede.
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {THREE.Object3D} objeto objeto com collider
 * @param {string} tag tag procurada
 * @returns {boolean} true se o objeto estiver apoiado
 */
export function estaApoiado(fisica, objeto, tag) {
  const collider = objeto.userData.collider;
  let apoiado = false;
  fisica.contactPairsWith(collider, (outro) => {
    if (objetosPorCollider.get(outro.handle)?.userData.tag !== tag) return;
    fisica.contactPair(collider, outro, (contacto, trocados) => {
      const normalY = trocados ? contacto.normal().y : -contacto.normal().y;
      if (contacto.numContacts() > 0 && normalY > 0.5) apoiado = true;
    });
  });
  return apoiado;
}

/**
 * Lê os eventos de colisão e avisa os scripts dos objetos envolvidos (ficha 4).
 *
 * @param {RAPIER.World} fisica mundo da física
 * @param {RAPIER.EventQueue} eventos fila de eventos do último passo
 */
export function handleCollisions(fisica, eventos) {
  eventos.drainCollisionEvents((handle1, handle2, started) => {
    if (!started) return; // só interessa o início do toque

    const collider1 = fisica.getCollider(handle1);
    const collider2 = fisica.getCollider(handle2);
    const objeto1 = objetosPorCollider.get(handle1);
    const objeto2 = objetosPorCollider.get(handle2);
    if (!collider1 || !collider2 || !objeto1 || !objeto2) return;

    if (collider1.isSensor() || collider2.isSensor()) {
      objeto1.userData.script?.onTriggerEnter?.(objeto2);
      objeto2.userData.script?.onTriggerEnter?.(objeto1);
    } else {
      objeto1.userData.script?.onCollisionEnter?.(objeto2);
      objeto2.userData.script?.onCollisionEnter?.(objeto1);
    }
  });
}

/**
 * Destrói um objeto: remove o collider da física e o objeto da cena (ficha 4).
 * Se saísse só o objeto gráfico, o collider continuava lá, invisível.
 *
 * @param {THREE.Object3D} objeto objeto a destruir
 */
export function destroyObject(objeto) {
  const collider = objeto.userData.collider;
  if (collider) {
    objetosPorCollider.delete(collider.handle);
    objeto.userData.physics.removeCollider(collider, false);
    objeto.userData.collider = null;
  }
  objeto.removeFromParent();
}

/**
 * Copia a posição dos corpos físicos para os objetos gráficos (ficha 2).
 *
 * @param {THREE.Scene} cena cena a percorrer
 */
export function syncPhysics(cena) {
  cena.traverse((objeto) => {
    const corpo = objeto.userData.rigidBody;
    if (!corpo) return;
    const posicao = corpo.translation();
    objeto.position.x = posicao.x;
    objeto.position.y = posicao.y;
    objeto.rotation.z = corpo.rotation();
  });
}
