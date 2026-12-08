// Recurso, sala 2: timeout, duas caixas e o elevador.
// A Matemática empurra a primeira caixa para o botão `e`: o elevador fica vivo enquanto a
// caixa lá estiver. A caminho do poço, ela puxa um `timeout` que abre o último muro do
// Java durante 6 segundos. Na sala de baixo, o Java empurra a segunda caixa para o botão
// `t`, que segura o portão do caminho até ao poço. Os dois sobem e, em cima do botão do
// topo, nasce o recurso e abrem as portas.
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
const FIM_TEORICAS = 8.85;
const POCO = 9.05;
const TIMEOUT = 6;
const nivel = await prepararSala(0x564c42);
const { fisica, mundo, chao } = nivel;
const { java, matematica, scripts } = await criarDupla(nivel, [-9.8, A0 + 0.55], [8.3, A0 + 0.55]);
const ambos = [java, matematica];

// ---------- Laboratório (Java) ----------
await andar(fisica, chao, "LabA0", -1, A0, "dentro");
await faixa(fisica, mundo, "LabAgua0a", -7.5, A0, 0.6, "agua");
await faixa(fisica, mundo, "LabAgua0b", -3.0, A0, 0.6, "agua");

await laje(fisica, chao, "LabA1", -10.7, -1.6, A1);
const tampaLab1 = await tampa(fisica, mundo, "TampaLab1", -1.6, -0.1, A1);
const provaJava = await criarProva(nivel, "Java", "java", -3.0, -4.2, A1);
await faixa(fisica, mundo, "LabAgua1", -7.5, A1, 0.6, "agua");

await andar(fisica, chao, "LabA2", -1, A2, "fora");
await faixa(fisica, mundo, "LabFogo2", -4.0, A2, 1.4, "fogo");
await faixa(fisica, mundo, "LabAgua2", -7.0, A2, 0.6, "agua");

await andar(fisica, chao, "LabA3", -1, A3, "dentro");
const muroTimeout = await muro(fisica, mundo, "MuroTimeout", -8.4, A3);
await faixa(fisica, mundo, "LabAgua3", -6.0, A3, 0.6, "agua");

// ---------- Teóricas (Matemática) e topo ----------
await laje(fisica, chao, "TeoA0a", 0.1, 5.0, A0);
const tampaTeo0 = await tampa(fisica, mundo, "TampaTeo0", 5.0, 6.5, A0);
await laje(fisica, chao, "TeoA0b", 6.5, FIM_TEORICAS, A0);
const provaMat = await criarProva(nivel, "Mat", "matematica", 7.5, 6.75, A0);

// Andar 1: caixa e botão e à esquerda, timeout a caminho do poço, à direita.
await andar(fisica, chao, "TeoA1", 1, A1, null, FIM_TEORICAS);
const botaoE = await criarBotao(fisica, "BotaoE", 1.4, A1, 1, "botao-e");
mundo.add(botaoE);
const caixaE = await criarCaixa(fisica, mundo, "CaixaE", 3.4, A1);
await batente(fisica, chao, "BatenteE", 0.55, A1);
// O segundo batente, junto ao poço, impede que a caixa caia no elevador e se perca.
await batente(fisica, chao, "BatentePoco", 8.5, A1);

await andar(fisica, chao, "TeoA2", 1, A2, null, FIM_TEORICAS);
await andar(fisica, chao, "TeoA3", 1, A3, null, FIM_TEORICAS);

// ---------- Poço do elevador ----------
await macico(fisica, chao, "ParedePoco", 8.95, A1 - 0.55, 0.2, A1 - 0.55 - (SALA + 1.05));
const plataforma = await plataformaElevador(fisica, mundo, "Elevador", (POCO + 10.7) / 2, SALA, 1.5);
const elevador = new Elevador(plataforma, [SALA, A1, A0]);

// ---------- Sala de baixo: segunda caixa, botão t e portão ----------
await laje(fisica, chao, "Sala", -10.7, POCO, SALA);
const botaoT = await criarBotao(fisica, "BotaoT", -8.6, SALA, 1, "botao-t");
mundo.add(botaoT);
await batente(fisica, chao, "BatenteT", -9.35, SALA);
const caixaT = await criarCaixa(fisica, mundo, "CaixaT", -3.0, SALA);
const portao = await muro(fisica, mundo, "Portao", 4.0, SALA);

// ---------- Topo: nasce o recurso ----------
const botaoChegada = await criarBotao(fisica, "Recurso", 2.6, A0, 1.6, "chegada");
mundo.add(botaoChegada);
const { portaJava, portaMatematica } = await criarPortas(nivel, [0.9, A0], [4.2, A0]);

const alavancas = [
  criarAlavancaPara(nivel, "Lab1", -10.2, A1, tampaLab1, ambos),
  criarAlavancaPara(nivel, "AbreTeo", -5.5, A1, tampaTeo0, ambos),
  // timeout: a Matemática abre o último muro do Java durante 6 segundos.
  criarAlavancaPara(nivel, "Timeout", 7.7, A1, muroTimeout, ambos, TIMEOUT),
];

const regras = new RegrasElevador({
  fisica,
  java,
  matematica,
  portaJava,
  portaMatematica,
  elevador,
  botoesElevador: [botaoE],
  botaoPortao: botaoT,
  portao,
  botaoChegada,
  caixas: [caixaE, caixaT],
  cenaAtual: "level3b",
  proximaCena: "vitoria",
});
const desafio = new Desafio({ fisica, java, matematica, perguntas: [provaJava, provaMat] });

iniciarCiclo(nivel, [...scripts, regras, elevador, desafio, ...alavancas], scripts);
