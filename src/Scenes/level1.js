// Cena do nível 1, Aulas. Lajes em tijolo, a encher o ecrã: cada andar
// está ao lado do de cima, não por baixo, para a pedra ser grossa e o salto
// não bater no teto. Os dois começam juntos e descem em ziguezague.
// A água mata o Java. O fogo mata a Matemática. O portão do fim só abre
// enquanto ela segura submeterTPC().
import { criarBotao } from "../Prefabs/botao.js";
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
import "./hud.css";

const ICONE_JAVA = "assets/Sprites/Icons/java.png";
const ICONE_MATEMATICA = "assets/Sprites/Icons/matematica.png";

const nivel = await criarNivel();
const { fisica, mundo, chao } = nivel;

mundo.add(await criarFundo(0x8d7b62));
await limites(fisica, chao, mundo);

// Quatro colunas, fenda estreita. A descida cai na coluna ao lado.
await montarTemplo(fisica, chao, new Set(["6_0", "6_2"]));

// Cada faixa fica no meio do caminho, com chão livre antes e depois.
// A placa nunca fica em cima da faixa: o dono morreria ao responder.
await faixa(fisica, mundo, "FogoLaje", -2.6, 3.3, 0.7, "fogo");
await faixa(fisica, mundo, "AguaLaje", 1.15, 1.8, 0.65, "agua");
await faixa(fisica, mundo, "FogoLaje2", 2.6, -1.2, 0.7, "fogo");
await faixa(fisica, mundo, "AguaLaje2", -1.7, -2.7, 0.6, "agua");

// Laje do Java, da esquerda para a direita: água, placa, muro, ficha.
const muroJava = await muro(fisica, mundo, "MuroJava", 3.7, 1.8);
criarPlaca(fisica, mundo, "PlacaJava", 2.5, 1.8, "desafio-java", 0xd64545, 1);
// Laje da Matemática, da direita para a esquerda: água, placa, muro, ficha.
const muroMat = await muro(fisica, mundo, "MuroMat", -3.95, -2.7);
criarPlaca(fisica, mundo, "PlacaMat", -2.9, -2.7, "desafio-mat", 0x2a9d8f, 1);

await macico(fisica, chao, "SalaFinal", 0, -5.15, 20.4, 0.5);
const portao = await muro(fisica, mundo, "Portao", 4.2, -5.15);
const botaoTPC = await criarBotao(fisica, "BotaoTPC", -3.6, -5.15, 1, "botao-tpc");
mundo.add(botaoTPC);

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
    {
      tag: "desafio-java",
      dono: "java",
      muro: muroJava,
      pergunta: "Qual destas linhas cria um objeto?",
      opcoes: ["Conta c;", "c = new Conta();", "c = null;"],
      certa: 1,
    },
    {
      tag: "desafio-mat",
      dono: "matematica",
      muro: muroMat,
      pergunta: "Quanto é 9 × 6?",
      opcoes: ["45", "54", "56", "63"],
      certa: 1,
    },
  ],
});

iniciarCiclo(
  nivel,
  [javaScript, matematicaScript, regras, desafio, new ScoreManager(document.querySelector("#scoreValue"))],
  [javaScript, matematicaScript],
);
