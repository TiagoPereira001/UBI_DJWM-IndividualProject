// O que as seis salas têm em comum: arranque, personagens, portas, provas e alavancas.
// Cada levelN.js / levelNb.js só desenha a sua sala e escolhe as suas regras.
import { divisoria, limites, muro } from "../Prefabs/construcao.js";
import { criarFundo } from "../Prefabs/fundo.js";
import { criarPersonagem } from "../Prefabs/personagem.js";
import { criarPorta } from "../Prefabs/porta.js";
import { Alavanca, criarAlavanca } from "../Scripts/Alavanca.js";
import { criarPlaca } from "../Scripts/Desafio.js";
import { criarNivel } from "../Scripts/Nivel.js";
import { perguntaParaPlaca } from "../Scripts/Perguntas.js";
import { Player } from "../Scripts/Player.js";

const ICONE_JAVA = "assets/Sprites/Icons/java.png";
const ICONE_MATEMATICA = "assets/Sprites/Icons/matematica.png";
const VERMELHO = 0xd64545;
const VERDE = 0x2a9d8f;

/**
 * Cena vazia com fundo, paredes dos lados, abismo e parede do meio.
 *
 * @param {number} tom cor do fundo desta sala
 * @returns {Promise<object>} o resultado de criarNivel
 */
export async function prepararSala(tom) {
  const nivel = await criarNivel();
  nivel.mundo.add(await criarFundo(tom));
  await limites(nivel.fisica, nivel.chao, nivel.mundo);
  await divisoria(nivel.fisica, nivel.chao);
  return nivel;
}

/**
 * Java e Matemática, com o script Player de cada um.
 *
 * @param {object} nivel resultado de prepararSala
 * @param {number[]} posJava [x, y] do Java
 * @param {number[]} posMatematica [x, y] da Matemática
 * @returns {Promise<object>} java, matematica e os dois scripts
 */
export async function criarDupla({ fisica, mundo }, posJava, posMatematica) {
  const java = await criarPersonagem(fisica, "Java", posJava[0], posJava[1], "java");
  const matematica = await criarPersonagem(fisica, "Matematica", posMatematica[0], posMatematica[1], "matematica");
  mundo.add(java, matematica);
  return {
    java,
    matematica,
    scripts: [new Player(java, "Java", "JumpJava"), new Player(matematica, "Matematica", "JumpMatematica")],
  };
}

/**
 * As duas portas, fechadas. Cada uma só aceita a sua personagem.
 *
 * @param {object} nivel resultado de prepararSala
 * @param {number[]} posJava [x, superfície] da porta do Java
 * @param {number[]} posMatematica [x, superfície] da porta da Matemática
 * @returns {Promise<object>} portaJava e portaMatematica
 */
export async function criarPortas({ fisica, mundo }, posJava, posMatematica) {
  const portaJava = await criarPorta(fisica, "PortaJava", posJava[0], posJava[1] + 0.7, "porta-java", ICONE_JAVA, VERMELHO);
  const portaMatematica = await criarPorta(
    fisica,
    "PortaMatematica",
    posMatematica[0],
    posMatematica[1] + 0.7,
    "porta-matematica",
    ICONE_MATEMATICA,
    VERDE,
  );
  mundo.add(portaJava, portaMatematica);
  return { portaJava, portaMatematica };
}

/**
 * Placa com pergunta e o muro que ela abre. A placa só reage ao dono.
 *
 * @param {object} nivel resultado de prepararSala
 * @param {string} nome nome da prova, único na sala
 * @param {"java"|"matematica"} dono quem responde
 * @param {number} xPlaca centro da placa
 * @param {number} xMuro centro do muro
 * @param {number} superficie chão onde estão
 * @returns {Promise<object>} pergunta pronta para o Desafio
 */
export async function criarProva({ fisica, mundo }, nome, dono, xPlaca, xMuro, superficie) {
  const tag = `desafio-${nome}`;
  const muroProva = await muro(fisica, mundo, `Muro${nome}`, xMuro, superficie);
  criarPlaca(fisica, mundo, `Placa${nome}`, xPlaca, superficie, tag, dono === "java" ? VERMELHO : VERDE, 1);
  return perguntaParaPlaca({ tag, dono, muro: muroProva }, dono);
}

/**
 * Alavanca que desliga um alvo (muro ou tampa de alçapão).
 *
 * @param {object} nivel resultado de prepararSala
 * @param {string} nome nome da alavanca, único na sala
 * @param {number} x centro da alavanca
 * @param {number} superficie chão onde está
 * @param {THREE.Object3D} alvo o que ela abre
 * @param {THREE.Object3D[]} pessoas quem a pode puxar
 * @param {number} [duracao] segundos aberta; 0 para sempre
 * @returns {Alavanca} script da alavanca
 */
export function criarAlavancaPara({ fisica, mundo }, nome, x, superficie, alvo, pessoas, duracao = 0) {
  const tag = `alavanca-${nome}`;
  const alavanca = criarAlavanca(fisica, mundo, `Alavanca${nome}`, x, superficie, tag);
  // Uma alavanca que só o Java pode puxar fica vermelha, como a porta dele.
  if (pessoas.length === 1 && pessoas[0].name === "Java") alavanca.material.color.set(VERMELHO);
  return new Alavanca({ fisica, pessoas, tag, alvo, alavanca, duracao });
}
