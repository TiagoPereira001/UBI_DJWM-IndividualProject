// Recurso, sala 1: r = new Ponte() e s = new Escada().
// A mesma ideia do Exame, mais apertada. O buraco r do Java só tem ponte enquanto a
// Matemática segura r. O degrau s dela só existe enquanto o Java segura s.
// O caminho dela até ao botão r abre com um `timeout`: a alavanca do Java abre o muro
// durante 6 segundos, e ela tem de estar à espera para passar.
//
// A disposição das plataformas desta sala foi feita na maior parte com ajuda de IA
// e depois afinada e testada à mão (ver construcao.js).
import { criarBotao } from "../Prefabs/botao.js";
import { ANDARES, SALA, andar, buraco, faixa, laje, muro, ponteInicial, tampa } from "../Prefabs/construcao.js";
import { criarZona } from "../Prefabs/zona.js";
import { Desafio } from "../Scripts/Desafio.js";
import { iniciarCiclo } from "../Scripts/Nivel.js";
import { RegrasRecurso } from "../Scripts/RegrasRecurso.js";
import { criarAlavancaPara, criarDupla, criarPortas, criarProva, prepararSala } from "./sala.js";
import "./hud.css";

const [A0, A1, A2, A3] = ANDARES;
const LARGURA_NULL = 4.6; // mais do que o salto a correr, que cobre cerca de 4
const TIMEOUT = 6; // segundos que o muro fica aberto
const nivel = await prepararSala(0x5c5348);
const { fisica, mundo, chao } = nivel;
const { java, matematica, scripts } = await criarDupla(nivel, [-9.8, A0 + 0.55], [9.8, A0 + 0.55]);
const ambos = [java, matematica];

// ---------- Laboratório (Java) ----------
await laje(fisica, chao, "LabA0", -10.7, -1.6, A0);
await faixa(fisica, mundo, "LabAgua0a", -7.5, A0, 0.6, "agua");
await faixa(fisica, mundo, "LabAgua0b", -3.0, A0, 0.6, "agua");

await andar(fisica, chao, "LabA1", -1, A1, "fora");
const provaJava = await criarProva(nivel, "Java", "java", -2.6, -3.8, A1);
await faixa(fisica, mundo, "LabFogo1", -6.0, A1, 1.4, "fogo");

// Andar 2: alçapão na ponta de fora e, a caminho da alavanca, o buraco r.
await laje(fisica, chao, "LabA2a", -9.2, -7.4, A2);
await laje(fisica, chao, "LabA2b", -2.8, -0.1, A2);
const tampaLab2 = await tampa(fisica, mundo, "TampaLab2", -10.7, -9.2, A2);
const ponteR = await ponteInicial(fisica, mundo, "PonteR", -5.1, A2, LARGURA_NULL);
buraco(fisica, mundo, "NullR", -5.1, A2, LARGURA_NULL, ponteR);

await andar(fisica, chao, "LabA3", -1, A3, "dentro");
const botaoS = await criarBotao(fisica, "BotaoS", -7.0, A3, 1, "botao-s");
mundo.add(botaoS);
await faixa(fisica, mundo, "LabAgua3", -3.6, A3, 0.6, "agua");

// ---------- Teóricas (Matemática) ----------
await andar(fisica, chao, "TeoA0", 1, A0, "dentro");
const provaMat = await criarProva(nivel, "Mat", "matematica", 8.0, 6.8, A0);
await faixa(fisica, mundo, "TeoFogo0", 3.5, A0, 0.6, "fogo");

await laje(fisica, chao, "TeoA1", 1.6, 10.7, A1);
const tampaTeo1 = await tampa(fisica, mundo, "TampaTeo1", 0.1, 1.6, A1);
await faixa(fisica, mundo, "TeoFogo1", 5.0, A1, 0.6, "fogo");

await andar(fisica, chao, "TeoA2", 1, A2, "fora");
const muroR = await muro(fisica, mundo, "MuroR", 2.5, A2);
const botaoR = await criarBotao(fisica, "BotaoR", 4.0, A2, 1, "botao-r");
mundo.add(botaoR);
await faixa(fisica, mundo, "TeoAgua2", 6.8, A2, 1.4, "agua");

// Andar 3: o degrau s, entre 2,4 e 7.
await laje(fisica, chao, "TeoA3a", 7.0, 10.7, A3);
await laje(fisica, chao, "TeoA3b", 1.6, 2.4, A3);
const degrauS = await ponteInicial(fisica, mundo, "DegrauS", 4.7, A3, LARGURA_NULL);
buraco(fisica, mundo, "NullS", 4.7, A3, LARGURA_NULL, degrauS);

const alavancas = [
  // O alçapão do Java abre na ponta de dentro, depois do buraco r.
  criarAlavancaPara(nivel, "Lab2", -0.6, A2, tampaLab2, ambos),
  criarAlavancaPara(nivel, "Teo1", 10.2, A1, tampaTeo1, ambos),
  // timeout: o Java abre o caminho dela até r durante 6 segundos.
  criarAlavancaPara(nivel, "AbreR", -9.0, A2, muroR, ambos, TIMEOUT),
];

// ---------- Sala de baixo ----------
await laje(fisica, chao, "Sala", -10.7, 10.7, SALA);
const chegada = criarZona(fisica, "Chegada", 0, SALA + 0.6, 21, 1.2, 0x000000, "chegada");
chegada.visible = false;
mundo.add(chegada);
const { portaJava, portaMatematica } = await criarPortas(nivel, [7.6, SALA], [-7.6, SALA]);

const regras = new RegrasRecurso({
  fisica,
  java,
  matematica,
  portaJava,
  portaMatematica,
  ponteR,
  escada: [degrauS],
  botaoR,
  botaoS,
  cenaAtual: "level3",
  proximaCena: "level3b",
});
const desafio = new Desafio({ fisica, java, matematica, perguntas: [provaJava, provaMat] });

iniciarCiclo(nivel, [...scripts, regras, desafio, ...alavancas], scripts);
