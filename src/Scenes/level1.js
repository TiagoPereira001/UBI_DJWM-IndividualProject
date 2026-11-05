import RAPIER from "@dimforge/rapier2d-compat";
import * as THREE from "three";
import { criarRetangulo } from "../Materials/retangulo.js";
import { criarRotulo } from "../Materials/rotulo.js";
import { criarPlataforma } from "../Prefabs/plataforma.js";
import {
  addBoxCollider,
  addRigidbody,
  handleCollisions,
  syncPhysics,
} from "../Scripts/Physics.js";
import { Player } from "../Scripts/Player.js";
import { Regras } from "../Scripts/Regras.js";
import "./level1.css";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.prepend(renderer.domElement);

const camera = new THREE.OrthographicCamera();
camera.position.z = 10;

// A ficha usa metade da altura igual a 5. Esta sala é mais larga,
// por isso a câmara cresce até o nível caber, e fica centrada nele.
function resizeScreen() {
  const aspecto = window.innerWidth / window.innerHeight;
  let meiaAltura = 4.6;
  let meiaLargura = meiaAltura * aspecto;
  if (meiaLargura < 11.6) {
    meiaLargura = 11.6;
    meiaAltura = meiaLargura / aspecto;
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

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1e2430);

await RAPIER.init();
const fisica = new RAPIER.World({ x: 0, y: -9.81 });

const mundo = new THREE.Group();
mundo.name = "World";
scene.add(mundo);

const chao = new THREE.Group();
chao.name = "Ground";
mundo.add(chao);

const plataformas = [
  criarPlataforma("ChaoJavaA", -7.5, 1.6, 6, 0.4),
  criarPlataforma("ChaoJavaB", -1.4, 1.6, 2.2, 0.4),
  criarPlataforma("ChaoJavaC", 7.8, 1.6, 5.4, 0.4),
  criarPlataforma("ChaoMatA", -7.5, -2.2, 6, 0.4),
  criarPlataforma("ChaoMatB", 4, -2.2, 13, 0.4),
  criarPlataforma("ParedeEsquerda", -10.7, -0.4, 0.3, 8),
  criarPlataforma("ParedeDireita", 10.7, -0.4, 0.3, 8),
];
chao.add(...plataformas);
for (const plataforma of chao.children) addBoxCollider(fisica, plataforma);

const ponte = criarPlataforma("Ponte", 1.8, 1.6, 8.8, 0.4, 0xb7c4a4);
scene.add(ponte);
addBoxCollider(fisica, ponte);
ponte.userData.collider.setEnabled(false);
ponte.visible = false;

sensor("FogoJava", -6.5, 1.95, 2.2, 0.35, 0xe07a32, "fogo");
sensor("AguaJava", -3.5, 0.7, 1.7, 0.9, 0x49b6d6, "agua");
sensor("AguaMat", -6.5, -1.85, 2.2, 0.35, 0x49b6d6, "agua");
sensor("FogoMat", -3.5, -3.05, 1.7, 0.9, 0xe07a32, "fogo");
sensor("Vazio", 2.4, 1.2, 5, 0.55, 0x12151c, "vazio", false);
sensor("Botao", 2.4, -1.75, 1.2, 0.6, 0xe2c14a, "botao");
sensor("PortaJava", 8.9, 2.15, 3.8, 1.2, 0xd64545, "porta-java");
sensor("PortaMatematica", 8.9, -1.55, 3.8, 1.2, 0x2a9d8f, "porta-matematica");

const buraco = criarRetangulo(5.2, 0.55, 0x12151c);
buraco.position.set(2.4, 1.6, 0.2);
scene.add(buraco);

scene.add(criarRotulo("fogo", -6.5, 2.55, 1.6));
scene.add(criarRotulo("água", -3.5, 2.45, 1.6));
scene.add(criarRotulo("null", 2.4, 2.45, 1.8));
scene.add(criarRotulo("água", -6.5, -1.35, 1.6));
scene.add(criarRotulo("fogo", -3.5, -1.35, 1.6));
scene.add(criarRotulo("p = new Ponte()", 2.4, -0.95, 3.6));
scene.add(criarRotulo("porta", 8.9, 3.05, 1.6));
scene.add(criarRotulo("porta", 8.9, -0.7, 1.6));

const java = criarPersonagem("Java", -9.2, 2.35, 0xd64545, "java");
const matematica = criarPersonagem("Matematica", -9.2, -1.45, 0x2a9d8f, "matematica");
scene.add(java, matematica);
addRigidbody(fisica, java, 1, true);
addRigidbody(fisica, matematica, 1, true);
addBoxCollider(fisica, java, 1, 1, 0, 0, false, 0.08);
addBoxCollider(fisica, matematica, 1, 1, 0, 0, false, 0.08);

const javaScript = new Player(java, "Java", "JumpJava");
const matematicaScript = new Player(matematica, "Matematica", "JumpMatematica");
const regras = new Regras({
  fisica,
  java,
  matematica,
  ponte,
  textoPonte: document.querySelector("#ponte"),
});
const scripts = [javaScript, matematicaScript, regras];

const eventos = new RAPIER.EventQueue(true);
const PASSO_FIXO = 1 / 50;
fisica.timestep = PASSO_FIXO;
let acumulador = 0;
let tempoAnterior = performance.now();

for (const script of scripts) script.start?.();

renderer.setAnimationLoop((agora) => {
  const dt = Math.min((agora - tempoAnterior) / 1000, 0.1);
  tempoAnterior = agora;

  for (const script of scripts) script.update?.(dt);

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

function sensor(nome, x, y, largura, altura, cor, tag, visivel = true) {
  const malha = criarRetangulo(largura, altura, cor);
  malha.name = nome;
  malha.position.set(x, y, 0.4);
  malha.visible = visivel;
  malha.userData.tag = tag;
  scene.add(malha);
  addBoxCollider(fisica, malha, 1, 1, 0, 0, true);
  return malha;
}

function criarPersonagem(nome, x, y, cor, tag) {
  const grupo = new THREE.Group();
  grupo.name = nome;
  grupo.userData.tag = tag;
  grupo.position.set(x, y, 2);
  const corpo = criarRetangulo(0.56, 0.9, cor);
  const cabeca = criarRetangulo(0.32, 0.18, 0xf3efe6);
  cabeca.position.y = 0.26;
  grupo.add(corpo, cabeca);
  return grupo;
}
