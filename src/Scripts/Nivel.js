import RAPIER from "@dimforge/rapier2d-compat";
import GUI from "lil-gui";
import * as THREE from "three";
import { Pausa } from "./Pausa.js";
import { handleCollisions, syncPhysics } from "./Physics.js";
import { PhysicsDebug } from "./PhysicsDebug.js";

// O que os dois níveis têm em comum: renderer, câmara, cena, física e ciclo de jogo.
// Nas fichas isto está dentro do level1.js. Com dois níveis, fica aqui para não se repetir.

const PASSO_FIXO = 1 / 50; // 50 vezes por segundo, como na ficha 2

// Metades mínimas da área visível. O nível é uma subida, por isso a câmara
// mostra pelo menos 13 de altura e 23 de largura, com o nível todo à vista.
const MEIA_ALTURA_MINIMA = 6.6;
const MEIA_LARGURA_MINIMA = 11.6;

/**
 * Prepara o que qualquer nível precisa antes de receber objetos.
 *
 * @returns {Promise<object>} renderer, camera, scene, fisica, mundo e chao
 */
export async function criarNivel() {
  // ---------- Renderer: desenha a cena num <canvas> ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  document.body.appendChild(renderer.domElement);

  // ---------- Main Camera (ortográfica = 2D) ----------
  const camera = new THREE.OrthographicCamera();
  camera.position.z = 10;

  function resizeScreen() {
    const aspeto = window.innerWidth / window.innerHeight;
    let meiaAltura = MEIA_ALTURA_MINIMA;
    let meiaLargura = meiaAltura * aspeto;
    if (meiaLargura < MEIA_LARGURA_MINIMA) {
      meiaLargura = MEIA_LARGURA_MINIMA;
      meiaAltura = meiaLargura / aspeto;
    }
    camera.left = -meiaLargura;
    camera.right = meiaLargura;
    camera.top = meiaAltura;
    camera.bottom = -meiaAltura;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  resizeScreen();
  window.addEventListener("resize", resizeScreen);

  // ---------- Cena e física ----------
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1e2430);

  await RAPIER.init();
  const fisica = new RAPIER.World({ x: 0, y: -9.81 });

  // ---------- Hierarquia da ficha 2: World > Ground ----------
  const mundo = new THREE.Group();
  mundo.name = "World";
  scene.add(mundo);

  const chao = new THREE.Group();
  chao.name = "Ground";
  mundo.add(chao);

  return { renderer, camera, scene, fisica, mundo, chao };
}

/**
 * Arranca o ciclo de jogo da ficha 2: update a cada frame, depois fixedUpdate,
 * física e colisões em passos fixos e, por fim, sincronizar e desenhar.
 *
 * @param {object} nivel resultado de criarNivel
 * @param {object[]} scripts scripts do nível
 * @param {object[]} jogadores scripts Player, para o Inspector
 */
export function iniciarCiclo({ renderer, camera, scene, fisica }, scripts, jogadores) {
  ligarFerramentasDebug(scene, fisica, scripts, jogadores);

  const pausa = new Pausa(document.querySelector("#pausa"));
  pausa.start();

  const eventos = new RAPIER.EventQueue(true);
  fisica.timestep = PASSO_FIXO;
  let acumulador = 0;
  let tempoAnterior = performance.now();

  for (const script of scripts) script.start?.();

  renderer.setAnimationLoop((agora) => {
    // segundos desde o último frame (no máximo 0.1)
    const dt = Math.min((agora - tempoAnterior) / 1000, 0.1);
    tempoAnterior = agora;

    // Em pausa, o jogo fica parado. O tempo acima continua a contar, para não haver um salto
    // ao voltar, e continua a desenhar, porque mudar o tamanho da janela limpa o canvas.
    // A pausa e uma pergunta aberta param o mesmo: scripts, física e input deixam de avançar.
    if (pausa.ativa || scripts.some((script) => script.parado)) {
      renderer.render(scene, camera);
      return;
    }

    // 1x por frame
    for (const script of scripts) script.update?.(dt);

    // em intervalos fixos
    acumulador += dt;
    while (acumulador >= PASSO_FIXO) {
      for (const script of scripts) script.fixedUpdate?.();
      fisica.step(eventos);
      handleCollisions(fisica, eventos);
      acumulador -= PASSO_FIXO;
    }

    syncPhysics(scene);
    renderer.render(scene, camera);
  });
}

// Com ?debug no endereço aparecem as ferramentas das fichas 2 e 3:
// caixas de colisão a verde, painel Inspector e hierarquia na consola.
function ligarFerramentasDebug(scene, fisica, scripts, jogadores) {
  if (!new URLSearchParams(window.location.search).has("debug")) return;

  scripts.push(new PhysicsDebug(scene, fisica));

  const gui = new GUI({ title: "Inspector" });
  for (const jogador of jogadores) {
    const pasta = gui.addFolder(jogador.object.name);
    pasta.add(jogador, "movementSpeed", 0, 10, 0.1);
    pasta.add(jogador, "jumpPower", 0, 20, 0.1);
  }

  mostrarHierarquia(scene);
}

function mostrarHierarquia(objeto, nivel = 0) {
  console.log("  ".repeat(nivel) + (objeto.name || objeto.type));
  for (const filho of objeto.children) mostrarHierarquia(filho, nivel + 1);
}
