import * as THREE from "three";
import RAPIER from "@dimforge/rapier2d-compat";

// Para cada collider, guarda o objeto do Three.js a que pertence.
const objetosPorCollider = new Map();

function registarCollider(fisica, objeto, collider) {
  objeto.userData.collider = collider;
  objeto.userData.physics = fisica;
  objetosPorCollider.set(collider.handle, objeto);
}

// Corpo dinâmico, como na ficha 2. A rotação trancada evita que a personagem caia de lado.
export function addRigidbody(fisica, objeto, massa = 1, trancarRotacao = false) {
  const descricao = RAPIER.RigidBodyDesc.dynamic()
    .setTranslation(objeto.position.x, objeto.position.y)
    .setAdditionalMass(massa);
  if (trancarRotacao) descricao.lockRotations();

  const corpo = fisica.createRigidBody(descricao);
  objeto.userData.rigidBody = corpo;
  return corpo;
}

// Caixa de colisão. isTrigger torna-a num sensor, como o círculo da ficha 4.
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

  // Cantos redondos deixam a personagem subir um degrau rente, em vez de ficar presa na junta.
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

export function percorrerIntersecoes(fisica, objeto, callback) {
  const collider = objeto.userData.collider;
  if (!collider) return;
  fisica.intersectionPairsWith(collider, (outro) => {
    const objetoOutro = objetosPorCollider.get(outro.handle);
    if (objetoOutro) callback(objetoOutro);
  });
}

export function percorrerContactos(fisica, objeto, callback) {
  const collider = objeto.userData.collider;
  if (!collider) return;
  fisica.contactPairsWith(collider, (outro) => {
    const objetoOutro = objetosPorCollider.get(outro.handle);
    if (objetoOutro) callback(objetoOutro);
  });
}

export function handleCollisions(fisica, eventos) {
  eventos.drainCollisionEvents((handle1, handle2, started) => {
    if (!started) return;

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
