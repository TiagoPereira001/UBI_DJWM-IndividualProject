// Aulas, sala 2: submeterTPC().
// Os andares 1 e 2 de cada um são alçapões: a alavanca está na ponta de lá. No andar 2,
// ao lado dela há outra, que abre o muro do último andar do outro.
// Na sala de baixo, o portão do Java só abre com `submeterTPC()` premido. A Matemática
// empurra a caixa para cima do botão: a caixa fica lá a segurá-lo, como uma variável
// guarda uma referência, e ela fica livre para ir para a porta dela.
//
// A disposição das plataformas desta sala foi feita na maior parte com ajuda de IA
// e depois afinada e testada à mão (ver construcao.js).
import { criarBotao } from "../Prefabs/botao.js";
import { criarCaixa } from "../Prefabs/caixa.js";
import { ANDARES, SALA, andar, batente, faixa, laje, muro, tampa } from "../Prefabs/construcao.js";
import { Desafio } from "../Scripts/Desafio.js";
import { iniciarCiclo } from "../Scripts/Nivel.js";
import { RegrasAulas } from "../Scripts/RegrasAulas.js";
import { criarAlavancaPara, criarDupla, criarPortas, criarProva, prepararSala } from "./sala.js";
import "./hud.css";

const [A0, A1, A2, A3] = ANDARES;
const nivel = await prepararSala(0x8a7a5e);
const { fisica, mundo, chao } = nivel;
const { java, matematica, scripts } = await criarDupla(nivel, [-9.8, A0 + 0.55], [9.8, A0 + 0.55]);
const ambos = [java, matematica];

// ---------- Laboratório (Java) ----------
await andar(fisica, chao, "LabA0", -1, A0, "dentro");
await faixa(fisica, mundo, "LabAgua0a", -7.5, A0, 0.6, "agua");
await faixa(fisica, mundo, "LabAgua0b", -2.5, A0, 0.6, "agua");

// Andares 1 e 2: alçapões junto à parede do meio, com a alavanca junto à parede de fora.
await laje(fisica, chao, "LabA1", -10.7, -1.6, A1);
const tampaLab1 = await tampa(fisica, mundo, "TampaLab1", -1.6, -0.1, A1);
const provaJava = await criarProva(nivel, "Java", "java", -2.6, -3.8, A1);
await faixa(fisica, mundo, "LabAgua1", -6.5, A1, 0.6, "agua");

await laje(fisica, chao, "LabA2", -10.7, -1.6, A2);
const tampaLab2 = await tampa(fisica, mundo, "TampaLab2", -1.6, -0.1, A2);
await faixa(fisica, mundo, "LabFogo2", -5.0, A2, 1.4, "fogo");

await andar(fisica, chao, "LabA3", -1, A3, "fora");
const muroLab3 = await muro(fisica, mundo, "MuroLab3", -2.4, A3);
await faixa(fisica, mundo, "LabAgua3", -6.0, A3, 0.6, "agua");

// ---------- Teóricas (Matemática) ----------
await andar(fisica, chao, "TeoA0", 1, A0, "dentro");
await faixa(fisica, mundo, "TeoFogo0a", 7.5, A0, 0.6, "fogo");
await faixa(fisica, mundo, "TeoFogo0b", 2.5, A0, 0.6, "fogo");

await laje(fisica, chao, "TeoA1", 1.6, 10.7, A1);
const tampaTeo1 = await tampa(fisica, mundo, "TampaTeo1", 0.1, 1.6, A1);
const provaMat = await criarProva(nivel, "Mat", "matematica", 2.6, 3.8, A1);
await faixa(fisica, mundo, "TeoFogo1", 6.5, A1, 0.6, "fogo");

await laje(fisica, chao, "TeoA2", 1.6, 10.7, A2);
const tampaTeo2 = await tampa(fisica, mundo, "TampaTeo2", 0.1, 1.6, A2);
await faixa(fisica, mundo, "TeoAgua2", 5.0, A2, 1.4, "agua");

await andar(fisica, chao, "TeoA3", 1, A3, "fora");
const muroTeo3 = await muro(fisica, mundo, "MuroTeo3", 2.4, A3);
await faixa(fisica, mundo, "TeoFogo3", 6.0, A3, 0.6, "fogo");

// Junto à parede de fora: o alçapão de cada um e, no andar 2, o muro do último andar do outro.
const alavancas = [
  criarAlavancaPara(nivel, "Lab1", -10.2, A1, tampaLab1, ambos),
  criarAlavancaPara(nivel, "Lab2", -10.2, A2, tampaLab2, ambos),
  criarAlavancaPara(nivel, "AbreTeo", -8.8, A2, muroTeo3, ambos),
  criarAlavancaPara(nivel, "Teo1", 10.2, A1, tampaTeo1, ambos),
  criarAlavancaPara(nivel, "Teo2", 10.2, A2, tampaTeo2, ambos),
  criarAlavancaPara(nivel, "AbreLab", 8.8, A2, muroLab3, ambos),
];

// ---------- Sala de baixo: submeterTPC() ----------
// O Java entra pela esquerda e a porta dele está atrás do portão. A Matemática entra
// pela direita e empurra a caixa para o meio, até ao batente, em cima do botão.
await laje(fisica, chao, "Sala", -10.7, 10.7, SALA);
const portao = await muro(fisica, mundo, "Portao", -6.0, SALA);
const botaoTPC = await criarBotao(fisica, "BotaoTPC", 1.6, SALA, 1, "botao-tpc");
mundo.add(botaoTPC);
await batente(fisica, chao, "Batente", 0.8, SALA);
const caixa = await criarCaixa(fisica, mundo, "Caixa", 6.5, SALA);
const { portaJava, portaMatematica } = await criarPortas(nivel, [-3.0, SALA], [4.2, SALA]);

const regras = new RegrasAulas({
  fisica,
  java,
  matematica,
  portaJava,
  portaMatematica,
  botaoTPC,
  portao,
  caixas: [caixa],
  cenaAtual: "level1b",
  proximaCena: "aulasconcluidas",
});
const desafio = new Desafio({ fisica, java, matematica, perguntas: [provaJava, provaMat] });

iniciarCiclo(nivel, [...scripts, regras, desafio, ...alavancas], scripts);
