// Cena do nível 2, Exame. O mesmo templo de lajes, com dois buracos null.
// A Matemática segura a ponte do Java e segue pela esquerda.
// O Java segura a ponte dela e segue pela direita.
import { criarBotao } from "../Prefabs/botao.js";
import { buraco, faixa, limites, macico, montarTemplo, muro, ponteInicial } from "../Prefabs/construcao.js";
import { criarFundo } from "../Prefabs/fundo.js";
import { criarPersonagem } from "../Prefabs/personagem.js";
import { criarPorta } from "../Prefabs/porta.js";
import { criarZona } from "../Prefabs/zona.js";
import { criarNivel, iniciarCiclo } from "../Scripts/Nivel.js";
import { Player } from "../Scripts/Player.js";
import { RegrasExame } from "../Scripts/RegrasExame.js";
import { Desafio, criarPlaca } from "../Scripts/Desafio.js";
import "./hud.css";

const ICONE_JAVA = "assets/Sprites/Icons/java.png";
const ICONE_MATEMATICA = "assets/Sprites/Icons/matematica.png";

const nivel = await criarNivel();
const { fisica, mundo, chao } = nivel;

mundo.add(await criarFundo(0x6a7580));
await limites(fisica, chao, mundo);

// 2_2 é a ponte do Java. 5_1 é a ponte da Matemática. O resto é pedra.
await montarTemplo(fisica, chao, new Set(["2_2", "5_1", "6_0", "6_2"]));

const ponteP = await ponteInicial(fisica, mundo, "PonteP", 2.58, 1.8, 4.91);
buraco(fisica, mundo, "NullP", 2.58, 1.8, 4.2);
const ponteQ = await ponteInicial(fisica, mundo, "PonteQ", -2.58, -2.7, 4.91);
buraco(fisica, mundo, "NullQ", -2.58, -2.7, 4.2);

// A água fica na ponte do Java, para ele saltar. O fogo fica no meio da laje
// da Matemática, longe da placa. Nada partilha o mesmo sítio.
await faixa(fisica, mundo, "AguaPonte", 3.6, 1.8, 0.6, "agua");
await faixa(fisica, mundo, "FogoMat", -7.8, 1.8, 0.7, "fogo");
await faixa(fisica, mundo, "FogoMat2", -2.6, 0.3, 0.65, "fogo");
await faixa(fisica, mundo, "AguaFim", 8.2, -2.7, 0.65, "agua");

// A placa e o muro da Matemática cortam a passagem para a ponte.
const muroMat = await muro(fisica, mundo, "MuroMat", -1.2, 3.3);
criarPlaca(fisica, mundo, "PlacaMat", -2.6, 3.3, "desafio-mat", 0x2a9d8f, 1);
// A placa e o muro do Java cortam a passagem para o botão dele.
const muroJava = await muro(fisica, mundo, "MuroJava", 2.5, -1.2);
criarPlaca(fisica, mundo, "PlacaJava", 3.7, -1.2, "desafio-java", 0xd64545, 1);

const botaoP = await criarBotao(fisica, "BotaoP", -4.3, 3.3, 1, "botao-p");
const botaoQ = await criarBotao(fisica, "BotaoQ", 1.05, -1.2, 1, "botao-q");
mundo.add(botaoP, botaoQ);

// A sala não chega debaixo da coluna da esquerda. Cair dali é o abismo.
// A ponte da Matemática é que leva à sala.
const sala = -5.15;
const salaCentro = 2.52;
await macico(fisica, chao, "SalaFinal", salaCentro, sala, 15.35, 0.5);
const chegada = criarZona(fisica, "Chegada", salaCentro, sala + 0.6, 14.6, 1.2, 0x000000, "chegada");
chegada.visible = false;
mundo.add(chegada);

const portaJava = await criarPorta(fisica, "PortaJava", 8.4, sala + 0.7, "porta-java", ICONE_JAVA, 0xd64545);
const portaMatematica = await criarPorta(
  fisica,
  "PortaMatematica",
  -4.0,
  sala + 0.7,
  "porta-matematica",
  ICONE_MATEMATICA,
  0x2a9d8f,
);
mundo.add(portaJava, portaMatematica);

const java = await criarPersonagem(fisica, "Java", -9.0, 4.8 + 0.55, "java");
const matematica = await criarPersonagem(fisica, "Matematica", -7.6, 4.8 + 0.55, "matematica");
mundo.add(java, matematica);

const javaScript = new Player(java, "Java", "JumpJava");
const matematicaScript = new Player(matematica, "Matematica", "JumpMatematica");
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
  proximaCena: "exameconcluido",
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
      pergunta: "O que é uma referência null?",
      opcoes: ["o número zero", "não aponta para objeto nenhum", "uma lista vazia"],
      certa: 1,
    },
    {
      tag: "desafio-mat",
      dono: "matematica",
      muro: muroMat,
      pergunta: "Quanto é 15 − 4 × 2?",
      opcoes: ["22", "7", "11"],
      certa: 1,
    },
  ],
});

iniciarCiclo(nivel, [javaScript, matematicaScript, regras, desafio], [javaScript, matematicaScript]);
