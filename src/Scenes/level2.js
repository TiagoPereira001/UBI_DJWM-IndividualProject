// Exame, sala 1: p = new Ponte() e q = new Ponte().
// O andar 2 do Java tem o buraco `null` p, que só tem ponte enquanto a Matemática segura p.
// O andar 3 dela tem o buraco q, que só tem ponte enquanto o Java segura q.
// A alavanca do andar 1 do Java abre o caminho dela até ao botão p.
// As portas nascem quando os dois chegam à sala de baixo.
//
// A disposição das plataformas desta sala foi feita na maior parte com ajuda de IA
// e depois afinada e testada à mão (ver construcao.js).
import { criarBotao } from "../Prefabs/botao.js";
import { ANDARES, SALA, andar, buraco, faixa, laje, muro, ponteInicial, tampa } from "../Prefabs/construcao.js";
import { criarZona } from "../Prefabs/zona.js";
import { Desafio } from "../Scripts/Desafio.js";
import { iniciarCiclo } from "../Scripts/Nivel.js";
import { RegrasExame } from "../Scripts/RegrasExame.js";
import { criarAlavancaPara, criarDupla, criarPortas, criarProva, prepararSala } from "./sala.js";
import "./hud.css";

const [A0, A1, A2, A3] = ANDARES;
const LARGURA_NULL = 4.6; // mais do que o salto a correr, que cobre cerca de 4
const nivel = await prepararSala(0x6a7580);
const { fisica, mundo, chao } = nivel;
const { java, matematica, scripts } = await criarDupla(nivel, [-9.8, A0 + 0.55], [9.8, A0 + 0.55]);
const ambos = [java, matematica];

// ---------- Laboratório (Java) ----------
await andar(fisica, chao, "LabA0", -1, A0, "dentro");
const provaJava = await criarProva(nivel, "Java", "java", -7.6, -6.4, A0);
await faixa(fisica, mundo, "LabAgua0", -3.5, A0, 0.6, "agua");

await laje(fisica, chao, "LabA1", -10.7, -1.6, A1);
const tampaLab1 = await tampa(fisica, mundo, "TampaLab1", -1.6, -0.1, A1);
await faixa(fisica, mundo, "LabAgua1", -7.5, A1, 0.6, "agua");

// Andar 2: o buraco p, entre -7 e -2,4.
await laje(fisica, chao, "LabA2a", -2.4, -0.1, A2);
await laje(fisica, chao, "LabA2b", -9.2, -7.0, A2);
const ponteP = await ponteInicial(fisica, mundo, "PonteP", -4.7, A2, LARGURA_NULL);
buraco(fisica, mundo, "NullP", -4.7, A2, LARGURA_NULL, ponteP);

await andar(fisica, chao, "LabA3", -1, A3, "dentro");
await faixa(fisica, mundo, "LabAgua3", -8.6, A3, 0.6, "agua");
const botaoQ = await criarBotao(fisica, "BotaoQ", -5.5, A3, 1, "botao-q");
mundo.add(botaoQ);

// ---------- Teóricas (Matemática) ----------
await andar(fisica, chao, "TeoA0", 1, A0, "dentro");
const provaMat = await criarProva(nivel, "Mat", "matematica", 7.6, 6.4, A0);
await faixa(fisica, mundo, "TeoFogo0", 3.5, A0, 0.6, "fogo");

await laje(fisica, chao, "TeoA1", 1.6, 10.7, A1);
const tampaTeo1 = await tampa(fisica, mundo, "TampaTeo1", 0.1, 1.6, A1);
await faixa(fisica, mundo, "TeoFogo1", 6.0, A1, 0.6, "fogo");

await andar(fisica, chao, "TeoA2", 1, A2, "fora");
const muroP = await muro(fisica, mundo, "MuroP", 2.5, A2);
const botaoP = await criarBotao(fisica, "BotaoP", 4.5, A2, 1, "botao-p");
mundo.add(botaoP);
await faixa(fisica, mundo, "TeoFogo2", 7.2, A2, 0.6, "fogo");

// Andar 3: o buraco q, entre 2,4 e 7.
await laje(fisica, chao, "TeoA3a", 7.0, 10.7, A3);
await laje(fisica, chao, "TeoA3b", 1.6, 2.4, A3);
const ponteQ = await ponteInicial(fisica, mundo, "PonteQ", 4.7, A3, LARGURA_NULL);
buraco(fisica, mundo, "NullQ", 4.7, A3, LARGURA_NULL, ponteQ);

const alavancas = [
  criarAlavancaPara(nivel, "Lab1", -10.2, A1, tampaLab1, ambos),
  criarAlavancaPara(nivel, "Teo1", 10.2, A1, tampaTeo1, ambos),
  // O Java abre o caminho da Matemática até ao botão p.
  criarAlavancaPara(nivel, "AbreP", -5.0, A1, muroP, ambos),
];

// ---------- Sala de baixo ----------
await laje(fisica, chao, "Sala", -10.7, 10.7, SALA);
const chegada = criarZona(fisica, "Chegada", 0, SALA + 0.6, 21, 1.2, 0x000000, "chegada");
chegada.visible = false;
mundo.add(chegada);
const { portaJava, portaMatematica } = await criarPortas(nivel, [7.6, SALA], [-7.6, SALA]);

const regras = new RegrasExame({
  fisica,
  java,
  matematica,
  portaJava,
  portaMatematica,
  ponteP,
  ponteQ,
  botaoP,
  botaoQ,
  cenaAtual: "level2",
  proximaCena: "level2b",
});
const desafio = new Desafio({ fisica, java, matematica, perguntas: [provaJava, provaMat] });

iniciarCiclo(nivel, [...scripts, regras, desafio, ...alavancas], scripts);
