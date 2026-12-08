// Aulas, sala 1: Laboratório (Java, à esquerda) e Teóricas (Matemática, à direita).
// Ensina o salto, o elemento de cada um, as placas, as alavancas e os alçapões.
// Dois andares de cada corredor são alçapões: cai-se em cima da tampa e é preciso ir
// à alavanca da outra ponta para a abrir. As alavancas do meio abrem o corredor do outro,
// por isso os dois avançam à vez. A porta só abre com as três fichas `classes`.
//
// A disposição das plataformas desta sala foi feita na maior parte com ajuda de IA
// e depois afinada e testada à mão (ver construcao.js).
import { ANDARES, SALA, andar, faixa, laje, muro, tampa } from "../Prefabs/construcao.js";
import { criarFicha } from "../Prefabs/ficha.js";
import { Desafio } from "../Scripts/Desafio.js";
import { iniciarCiclo } from "../Scripts/Nivel.js";
import { RegrasAulas } from "../Scripts/RegrasAulas.js";
import { ScoreManager } from "../Scripts/ScoreManager.js";
import { criarAlavancaPara, criarDupla, criarPortas, criarProva, prepararSala } from "./sala.js";
import "./hud.css";

const [A0, A1, A2, A3] = ANDARES;
const nivel = await prepararSala(0x8d7b62);
const { fisica, mundo, chao } = nivel;
const { java, matematica, scripts } = await criarDupla(nivel, [-9.8, A0 + 0.55], [9.8, A0 + 0.55]);
const ambos = [java, matematica];

// ---------- Laboratório (Java) ----------
await andar(fisica, chao, "LabA0", -1, A0, "dentro");
const provaJava = await criarProva(nivel, "Java", "java", -7.6, -6.4, A0);
await faixa(fisica, mundo, "LabAgua0", -3.5, A0, 0.6, "agua");

await laje(fisica, chao, "LabA1", -10.7, -1.6, A1);
const tampaLab1 = await tampa(fisica, mundo, "TampaLab1", -1.6, -0.1, A1);
await faixa(fisica, mundo, "LabAgua1", -4.0, A1, 0.6, "agua");

await andar(fisica, chao, "LabA2", -1, A2, "fora");
const muroLab2 = await muro(fisica, mundo, "MuroLab2", -3.0, A2);
await faixa(fisica, mundo, "LabFogo2", -5.5, A2, 1.2, "fogo");
await faixa(fisica, mundo, "LabAgua2", -7.5, A2, 0.6, "agua");

await laje(fisica, chao, "LabA3", -9.2, -0.1, A3);
const tampaLab3 = await tampa(fisica, mundo, "TampaLab3", -10.7, -9.2, A3);
await faixa(fisica, mundo, "LabAgua3", -3.0, A3, 0.6, "agua");

// ---------- Teóricas (Matemática) ----------
await andar(fisica, chao, "TeoA0", 1, A0, "dentro");
const provaMat = await criarProva(nivel, "Mat", "matematica", 7.6, 6.4, A0);
await faixa(fisica, mundo, "TeoFogo0", 3.5, A0, 0.6, "fogo");

await laje(fisica, chao, "TeoA1", 1.6, 10.7, A1);
const tampaTeo1 = await tampa(fisica, mundo, "TampaTeo1", 0.1, 1.6, A1);
await faixa(fisica, mundo, "TeoFogo1", 4.0, A1, 0.6, "fogo");

await andar(fisica, chao, "TeoA2", 1, A2, "fora");
const muroTeo2 = await muro(fisica, mundo, "MuroTeo2", 3.0, A2);
await faixa(fisica, mundo, "TeoAgua2", 5.5, A2, 1.2, "agua");
await faixa(fisica, mundo, "TeoFogo2", 7.5, A2, 0.6, "fogo");

await laje(fisica, chao, "TeoA3", 0.1, 9.2, A3);
const tampaTeo3 = await tampa(fisica, mundo, "TampaTeo3", 9.2, 10.7, A3);
await faixa(fisica, mundo, "TeoFogo3", 3.0, A3, 0.6, "fogo");

// ---------- Alavancas ----------
const alavancas = [
  // Cada um abre o seu alçapão na outra ponta do andar.
  criarAlavancaPara(nivel, "Lab1", -10.2, A1, tampaLab1, ambos),
  criarAlavancaPara(nivel, "Lab3", -0.6, A3, tampaLab3, ambos),
  criarAlavancaPara(nivel, "Teo1", 10.2, A1, tampaTeo1, ambos),
  criarAlavancaPara(nivel, "Teo3", 0.6, A3, tampaTeo3, ambos),
  // Revezamento: a Matemática abre o andar 2 do Java, e ele abre o dela.
  criarAlavancaPara(nivel, "AbreLab", 8.5, A1, muroLab2, ambos),
  criarAlavancaPara(nivel, "AbreTeo", -5.0, A3, muroTeo2, ambos),
];

// ---------- Fichas e sala de baixo ----------
mundo.add(
  await criarFicha(fisica, "class Main", -6.0, A1 + 0.55),
  await criarFicha(fisica, "class Aluno", 6.0, A1 + 0.55),
  await criarFicha(fisica, "class Exame", 0, SALA + 0.55),
);

await laje(fisica, chao, "Sala", -10.7, 10.7, SALA);
const { portaJava, portaMatematica } = await criarPortas(nivel, [7.6, SALA], [-7.6, SALA]);

const regras = new RegrasAulas({
  fisica,
  java,
  matematica,
  portaJava,
  portaMatematica,
  fichas: 3,
  cenaAtual: "level1",
  proximaCena: "level1b",
});
const desafio = new Desafio({ fisica, java, matematica, perguntas: [provaJava, provaMat] });

iniciarCiclo(
  nivel,
  [...scripts, regras, desafio, ...alavancas, new ScoreManager(document.querySelector("#scoreValue"))],
  scripts,
);
