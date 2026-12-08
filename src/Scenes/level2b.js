// Exame, sala 2: e = new Elevador() e implements TrabalhoDeGrupo.
// O Java desce o Laboratório até à sala de baixo. O elevador, no poço da direita,
// só existe enquanto alguém segura `e`: a Matemática segura-o e ele sobe até ao topo.
// Lá em cima, a alavanca do Java abre o caminho dela até à caixa. Ela empurra a caixa
// para o segundo botão `e`: com essa referência guardada, o elevador continua vivo
// e ela sobe também. As portas nascem quando os dois estão em cima do botão do topo.
//
// A disposição das plataformas desta sala foi feita na maior parte com ajuda de IA
// e depois afinada e testada à mão (ver construcao.js).
import { criarBotao } from "../Prefabs/botao.js";
import { criarCaixa } from "../Prefabs/caixa.js";
import {
  ANDARES,
  SALA,
  andar,
  batente,
  faixa,
  laje,
  macico,
  muro,
  plataformaElevador,
  tampa,
} from "../Prefabs/construcao.js";
import { Desafio } from "../Scripts/Desafio.js";
import { Elevador } from "../Scripts/Elevador.js";
import { iniciarCiclo } from "../Scripts/Nivel.js";
import { RegrasElevador } from "../Scripts/RegrasElevador.js";
import { criarAlavancaPara, criarDupla, criarPortas, criarProva, prepararSala } from "./sala.js";
import "./hud.css";

const [A0, A1, A2, A3] = ANDARES;
// O poço do elevador ocupa a ponta direita, de 9,05 à parede.
const FIM_TEORICAS = 8.85;
const POCO = 9.05;
const nivel = await prepararSala(0x627080);
const { fisica, mundo, chao } = nivel;
const { java, matematica, scripts } = await criarDupla(nivel, [-9.8, A0 + 0.55], [8.3, A0 + 0.55]);
const ambos = [java, matematica];

// ---------- Laboratório (Java) ----------
await andar(fisica, chao, "LabA0", -1, A0, "dentro");
const provaJava = await criarProva(nivel, "Java", "java", -7.6, -6.4, A0);
await faixa(fisica, mundo, "LabAgua0", -3.5, A0, 0.6, "agua");

await laje(fisica, chao, "LabA1", -10.7, -1.6, A1);
const tampaLab1 = await tampa(fisica, mundo, "TampaLab1", -1.6, -0.1, A1);
await faixa(fisica, mundo, "LabAgua1", -7.5, A1, 0.6, "agua");

await andar(fisica, chao, "LabA2", -1, A2, "fora");
await faixa(fisica, mundo, "LabAgua2", -4.5, A2, 0.6, "agua");

await andar(fisica, chao, "LabA3", -1, A3, "dentro");
await faixa(fisica, mundo, "LabAgua3", -6.0, A3, 0.6, "agua");

// ---------- Teóricas (Matemática) e topo ----------
// Andar 0: ela começa à direita. O alçapão do meio só abre com a alavanca do Java.
await laje(fisica, chao, "TeoA0a", 0.1, 5.0, A0);
const tampaTeo0 = await tampa(fisica, mundo, "TampaTeo0", 5.0, 6.5, A0);
await laje(fisica, chao, "TeoA0b", 6.5, FIM_TEORICAS, A0);
const provaMat = await criarProva(nivel, "Mat", "matematica", 7.5, 6.75, A0);

// Andar 1: o botão e dela, o muro que a separa da caixa e o segundo botão e.
await andar(fisica, chao, "TeoA1", 1, A1, null, FIM_TEORICAS);
const botaoE1 = await criarBotao(fisica, "BotaoE1", 7.3, A1, 1, "botao-e");
const botaoE2 = await criarBotao(fisica, "BotaoE2", 1.4, A1, 1, "botao-e2");
mundo.add(botaoE1, botaoE2);
const muroCaixa = await muro(fisica, mundo, "MuroCaixa", 4.7, A1);
const caixa = await criarCaixa(fisica, mundo, "Caixa", 3.4, A1);
await batente(fisica, chao, "Batente", 0.55, A1);
// O segundo batente, junto ao poço, impede que a caixa caia no elevador e se perca.
await batente(fisica, chao, "BatentePoco", 8.5, A1);

// Andares 2 e 3 das Teóricas: só pedra, por cima da sala.
await andar(fisica, chao, "TeoA2", 1, A2, null, FIM_TEORICAS);
await andar(fisica, chao, "TeoA3", 1, A3, null, FIM_TEORICAS);

// ---------- Poço do elevador ----------
// Parede entre as Teóricas e o poço, da sala até ao andar 1, onde se entra no elevador.
await macico(fisica, chao, "ParedePoco", 8.95, A1 - 0.55, 0.2, A1 - 0.55 - (SALA + 1.05));
const plataforma = await plataformaElevador(fisica, mundo, "Elevador", (POCO + 10.7) / 2, SALA, 1.5);
const elevador = new Elevador(plataforma, [SALA, A1, A0]);

// ---------- Sala de baixo: o chão acaba no poço ----------
await laje(fisica, chao, "Sala", -10.7, POCO, SALA);

// ---------- Topo: implements TrabalhoDeGrupo ----------
const botaoChegada = await criarBotao(fisica, "Implements", 2.6, A0, 1.6, "chegada");
mundo.add(botaoChegada);
const { portaJava, portaMatematica } = await criarPortas(nivel, [0.9, A0], [4.2, A0]);

const alavancas = [
  criarAlavancaPara(nivel, "Lab1", -10.2, A1, tampaLab1, ambos),
  // O Java abre o alçapão da Matemática quando passa pelo andar 1.
  criarAlavancaPara(nivel, "AbreTeo", -5.0, A1, tampaTeo0, ambos),
  // Já em cima, o Java abre o caminho dela até à caixa.
  // Fica na ponta, junto ao poço, para não ficar por baixo da Matemática quando a sala começa.
  criarAlavancaPara(nivel, "AbreCaixa", 8.7, A0, muroCaixa, [java]),
];

const regras = new RegrasElevador({
  fisica,
  java,
  matematica,
  portaJava,
  portaMatematica,
  elevador,
  botoesElevador: [botaoE1, botaoE2],
  botaoChegada,
  caixas: [caixa],
  cenaAtual: "level2b",
  proximaCena: "exameconcluido",
});
const desafio = new Desafio({ fisica, java, matematica, perguntas: [provaJava, provaMat] });

iniciarCiclo(nivel, [...scripts, regras, elevador, desafio, ...alavancas], scripts);
