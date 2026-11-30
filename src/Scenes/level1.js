// Cena do nível 1, Aulas. Templo com faixas, duas provas por personagem,
// alavanca a abrir o caminho do botão TPC, e uma caixa na sala final.
import { criarBotao } from "../Prefabs/botao.js";
import { criarCaixa } from "../Prefabs/caixa.js";
import { faixa, limites, macico, montarTemplo, muro } from "../Prefabs/construcao.js";
import { criarFicha } from "../Prefabs/ficha.js";
import { criarFundo } from "../Prefabs/fundo.js";
import { criarPersonagem } from "../Prefabs/personagem.js";
import { criarPorta } from "../Prefabs/porta.js";
import { criarNivel, iniciarCiclo } from "../Scripts/Nivel.js";
import { Player } from "../Scripts/Player.js";
import { RegrasAulas } from "../Scripts/RegrasAulas.js";
import { ScoreManager } from "../Scripts/ScoreManager.js";
import { Desafio, criarPlaca } from "../Scripts/Desafio.js";
import { Alavanca, criarAlavanca } from "../Scripts/Alavanca.js";
import { perguntaParaPlaca } from "../Scripts/Perguntas.js";
import "./hud.css";

const ICONE_JAVA = "assets/Sprites/Icons/java.png";
const ICONE_MATEMATICA = "assets/Sprites/Icons/matematica.png";

const nivel = await criarNivel();
const { fisica, mundo, chao } = nivel;

mundo.add(await criarFundo(0x8d7b62));
await limites(fisica, chao, mundo);

await montarTemplo(fisica, chao, new Set(["6_0", "6_2"]));

// Faixas no meio do caminho: o dono tem de saltar; a placa nunca fica em cima.
await faixa(fisica, mundo, "FogoLaje", -2.6, 3.3, 0.7, "fogo");
await faixa(fisica, mundo, "AguaLaje", 1.15, 1.8, 0.65, "agua");
await faixa(fisica, mundo, "FogoLaje2", 2.6, -1.2, 0.7, "fogo");
await faixa(fisica, mundo, "AguaLaje2", -1.7, -2.7, 0.6, "agua");
await faixa(fisica, mundo, "AguaTopo", -6.2, 4.8, 0.55, "agua");
await faixa(fisica, mundo, "FogoMeio", 7.2, 0.3, 0.55, "fogo");

// Primeiro bloqueio: cada um resolve a sua placa cedo no percurso.
const muroJava1 = await muro(fisica, mundo, "MuroJava1", -1.0, 4.8);
criarPlaca(fisica, mundo, "PlacaJava1", -2.4, 4.8, "desafio-java-1", 0xd64545, 1);
const muroMat1 = await muro(fisica, mundo, "MuroMat1", 1.0, 3.3);
criarPlaca(fisica, mundo, "PlacaMat1", 2.4, 3.3, "desafio-mat-1", 0x2a9d8f, 1);

// Segundo bloqueio, mais abaixo (como antes).
const muroJava2 = await muro(fisica, mundo, "MuroJava2", 3.7, 1.8);
criarPlaca(fisica, mundo, "PlacaJava2", 2.5, 1.8, "desafio-java-2", 0xd64545, 1);
const muroMat2 = await muro(fisica, mundo, "MuroMat2", -3.95, -2.7);
criarPlaca(fisica, mundo, "PlacaMat2", -2.9, -2.7, "desafio-mat-2", 0x2a9d8f, 1);

await macico(fisica, chao, "SalaFinal", 0, -5.15, 20.4, 0.5);

// O botão TPC fica atrás de um muro: a alavanca (no alto) abre-o.
const muroBotao = await muro(fisica, mundo, "MuroBotao", -5.4, -5.15);
const alavancaMesh = criarAlavanca(fisica, mundo, "AlavancaAulas", 6.5, 3.3, "alavanca-aulas");
const portao = await muro(fisica, mundo, "Portao", 4.2, -5.15);
const botaoTPC = await criarBotao(fisica, "BotaoTPC", -3.6, -5.15, 1, "botao-tpc");
mundo.add(botaoTPC);
await criarCaixa(fisica, mundo, "CaixaAulas", 6.8, -5.15);

mundo.add(
  await criarFicha(fisica, "class Main", -6.0, 4.8 + 0.55),
  await criarFicha(fisica, "class Aluno", 4.5, 1.8 + 0.55),
  await criarFicha(fisica, "class Exame", -4.7, -2.7 + 0.55),
);

const portaJava = await criarPorta(fisica, "PortaJava", 8.4, -5.15 + 0.7, "porta-java", ICONE_JAVA, 0xd64545);
const portaMatematica = await criarPorta(
  fisica,
  "PortaMatematica",
  0.4,
  -5.15 + 0.7,
  "porta-matematica",
  ICONE_MATEMATICA,
  0x2a9d8f,
);
mundo.add(portaJava, portaMatematica);

const java = await criarPersonagem(fisica, "Java", -9.2, 4.8 + 0.55, "java");
const matematica = await criarPersonagem(fisica, "Matematica", -7.5, 4.8 + 0.55, "matematica");
mundo.add(java, matematica);

const javaScript = new Player(java, "Java", "JumpJava");
const matematicaScript = new Player(matematica, "Matematica", "JumpMatematica");
const regras = new RegrasAulas({
  fisica,
  java,
  matematica,
  portaJava,
  portaMatematica,
  botaoTPC,
  portao,
  cenaAtual: "level1",
  proximaCena: "aulasconcluidas",
});

const desafio = new Desafio({
  fisica,
  java,
  matematica,
  perguntas: [
    perguntaParaPlaca({ tag: "desafio-java-1", dono: "java", muro: muroJava1 }, "java"),
    perguntaParaPlaca({ tag: "desafio-java-2", dono: "java", muro: muroJava2 }, "java"),
    perguntaParaPlaca({ tag: "desafio-mat-1", dono: "matematica", muro: muroMat1 }, "matematica"),
    perguntaParaPlaca({ tag: "desafio-mat-2", dono: "matematica", muro: muroMat2 }, "matematica"),
  ],
});

const alavanca = new Alavanca({
  fisica,
  pessoas: [java, matematica],
  tag: "alavanca-aulas",
  alvo: muroBotao,
  alavanca: alavancaMesh,
});

iniciarCiclo(
  nivel,
  [javaScript, matematicaScript, regras, desafio, alavanca, new ScoreManager(document.querySelector("#scoreValue"))],
  [javaScript, matematicaScript],
);
