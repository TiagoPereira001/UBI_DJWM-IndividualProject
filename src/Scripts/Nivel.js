import RAPIER from "@dimforge/rapier2d-compat";
import GUI from "lil-gui";
import * as THREE from "three";
import { Pausa } from "./Pausa.js";
import { handleCollisions, syncPhysics } from "./Physics.js";
import { PhysicsDebug } from "./PhysicsDebug.js";

// O que todas as salas têm em comum: renderer, câmara, cena, física e ciclo de jogo.
// Nas fichas isto está no level1.js. Como há seis salas, ficou aqui para não repetir código.

const PASSO_FIXO = 1 / 50; // 50 vezes por segundo, como na ficha 2

// Metades mínimas da área visível: pelo menos 14 de altura e 23 de largura,
// com a sala toda à vista.
const MEIA_ALTURA_MINIMA = 7.0;
const MEIA_LARGURA_MINIMA = 11.6;

// A câmara sobe um pouco: em cima fica uma faixa livre para o HUD, e os ícones
// por cima da cabeça, no andar de cima, não ficam tapados pelas pastilhas.
const SUBIDA_CAMARA = 0.7;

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
  camera.position.set(0, SUBIDA_CAMARA, 10);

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
  document.querySelector("#carregar")?.remove(); // a sala está pronta

  const cronometro = criarCronometro();

  renderer.setAnimationLoop((agora) => {
    // segundos desde o último frame (no máximo 0.1)
    const dt = Math.min((agora - tempoAnterior) / 1000, 0.1);
    tempoAnterior = agora;

    // Em pausa, o jogo fica parado. O tempo acima continua a contar, para não haver um salto
    // ao voltar, e continua a desenhar, porque mudar o tamanho da janela limpa o canvas.
    // A pausa e uma pergunta aberta param o mesmo: os scripts e a física. O teclado continua
    // a ser lido pelo Input, mas nenhum script o usa enquanto o jogo está parado.
    if (pausa.ativa || scripts.some((script) => script.parado)) {
      renderer.render(scene, camera);
      return;
    }

    cronometro?.(dt);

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

/**
 * Com ?tempo no endereço, mostra o tempo de jogo da sala, para provar o minuto do enunciado.
 * Só conta enquanto o jogo corre: a pausa e as perguntas das placas ficam de fora.
 *
 * @returns {function(number): void | undefined} soma dt ao cronómetro, ou nada sem ?tempo
 */
function criarCronometro() {
  if (!new URLSearchParams(window.location.search).has("tempo")) return undefined;

  const visor = document.createElement("div");
  visor.id = "cronometro";
  visor.style.cssText =
    "position:fixed;right:12px;bottom:12px;padding:4px 10px;border-radius:6px;" +
    "background:#000a;color:#fff;font:600 16px 'JetBrains Mono',monospace;z-index:5";
  document.body.append(visor);

  let segundos = 0;
  return (dt) => {
    segundos += dt;
    window.tempoDeJogo = segundos;
    visor.textContent = `${segundos.toFixed(1)} s`;
  };
}

// Com ?debug no endereço aparecem as ferramentas das fichas 2 e 3:
// caixas de colisão a verde, painel Inspector e hierarquia na consola.
function ligarFerramentasDebug(scene, fisica, scripts, jogadores) {
  if (!new URLSearchParams(window.location.search).has("debug")) return;

  // Fica acessível na consola do browser, para ver posições e corpos durante os testes.
  window.jogo = { scene, fisica, scripts };
  scripts.push(new PhysicsDebug(scene, fisica));

  const gui = new GUI({ title: "Inspector" });
  for (const jogador of jogadores) {
    const pasta = gui.addFolder(jogador.object.name);
    pasta.add(jogador, "movementSpeed", 0, 10, 0.1);
    pasta.add(jogador, "jumpPower", 0, 20, 0.1);
  }

  mostrarHierarquia(scene);
}

// Escreve a árvore da cena na consola, com recuo por nível (ficha 2).
function mostrarHierarquia(objeto, nivel = 0) {
  console.log("  ".repeat(nivel) + (objeto.name || objeto.type));
  for (const filho of objeto.children) mostrarHierarquia(filho, nivel + 1);
}
