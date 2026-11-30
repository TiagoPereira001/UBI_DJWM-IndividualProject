// Cena do nível 3, Recurso. Ponte e degrau temporários, duas alavancas,
// duas caixas e quatro provas — o recurso pede coordenação e paciência.
import { criarBotao } from "../Prefabs/botao.js";
import { criarCaixa } from "../Prefabs/caixa.js";
import { buraco, faixa, limites, macico, montarTemplo, muro, ponteInicial } from "../Prefabs/construcao.js";
import { criarFundo } from "../Prefabs/fundo.js";
import { criarPersonagem } from "../Prefabs/personagem.js";
import { criarPorta } from "../Prefabs/porta.js";
import { criarZona } from "../Prefabs/zona.js";
import { definirAtivo } from "../Scripts/Physics.js";
import { criarNivel, iniciarCiclo } from "../Scripts/Nivel.js";
import { Player } from "../Scripts/Player.js";
import { RegrasRecurso } from "../Scripts/RegrasRecurso.js";
import { Desafio, criarPlaca } from "../Scripts/Desafio.js";
import { Alavanca, criarAlavanca } from "../Scripts/Alavanca.js";
import { perguntaParaPlaca } from "../Scripts/Perguntas.js";
import "./hud.css";

const ICONE_JAVA = "assets/Sprites/Icons/java.png";
const ICONE_MATEMATICA = "assets/Sprites/Icons/matematica.png";

const nivel = await criarNivel();
const { fisica, mundo, chao } = nivel;

mundo.add(await criarFundo(0x5c5348));
await limites(fisica, chao, mundo);

await montarTemplo(fisica, chao, new Set(["2_2", "4_0", "6_0", "6_2"]));

const ponteR = await ponteInicial(fisica, mundo, "PonteR", 2.58, 1.8, 4.91);
buraco(fisica, mundo, "NullR", 2.58, 1.8, 4.2);
const degrauS = await macico(fisica, chao, "DegrauS", -7.75, -1.2, 4.91, 0.55);
definirAtivo(degrauS, false);
buraco(fisica, mundo, "NullS", -7.75, -1.2, 4.2);

await faixa(fisica, mundo, "AguaPonte", 3.6, 1.8, 0.6, "agua");
await faixa(fisica, mundo, "FogoCaminho", -7.8, 1.8, 0.7, "fogo");
await faixa(fisica, mundo, "FogoMeio", -2.6, 0.3, 0.65, "fogo");
await faixa(fisica, mundo, "AguaFim", 8.4, -2.7, 0.6, "agua");
await faixa(fisica, mundo, "AguaExtra", 7.2, 4.8, 0.5, "agua");
await faixa(fisica, mundo, "FogoExtra", 1.2, -2.7, 0.55, "fogo");

// Provas no caminho dos botões.
const muroJava = await muro(fisica, mundo, "MuroJava", 8.15, 0.3);
criarPlaca(fisica, mundo, "PlacaJava", 6.7, 0.3, "desafio-java", 0xd64545, 1);
const muroMat = await muro(fisica, mundo, "MuroMat", -2.0, -2.7);
criarPlaca(fisica, mundo, "PlacaMat", -3.6, -2.7, "desafio-mat", 0x2a9d8f, 1);

// Mais duas provas no meio do templo.
const muroJava2 = await muro(fisica, mundo, "MuroJava2", -1.1, 4.8);
criarPlaca(fisica, mundo, "PlacaJava2", -2.5, 4.8, "desafio-java-2", 0xd64545, 1);
const muroMat2 = await muro(fisica, mundo, "MuroMat2", 4.0, 3.3);
criarPlaca(fisica, mundo, "PlacaMat2", 2.7, 3.3, "desafio-mat-2", 0x2a9d8f, 1);

const botaoR = await criarBotao(fisica, "BotaoR", -4.3, 3.3, 1, "botao-r");
const botaoS = await criarBotao(fisica, "BotaoS", 9.25, 0.3, 1, "botao-s");
mundo.add(botaoR, botaoS);

const sala = -5.15;
const salaCentro = 2.65;
await macico(fisica, chao, "SalaFinal", salaCentro, sala, 15.1, 0.5);

// Duas alavancas: uma abre o muro da Matemática, outra o do Java na sala.
const muroSalaMat = await muro(fisica, mundo, "MuroSalaMat", -2.9, sala);
const muroSalaJava = await muro(fisica, mundo, "MuroSalaJava", 5.2, sala);
const alavancaMat = criarAlavanca(fisica, mundo, "AlavancaMat", -1.6, sala, "alavanca-mat");
const alavancaJava = criarAlavanca(fisica, mundo, "AlavancaJava", 3.4, sala, "alavanca-java");
await criarCaixa(fisica, mundo, "Caixa1", 7.2, sala);
await criarCaixa(fisica, mundo, "Caixa2", 0.8, sala);

const chegada = criarZona(fisica, "Chegada", salaCentro, sala + 0.6, 14.4, 1.2, 0x000000, "chegada");
chegada.visible = false;
mundo.add(chegada);

const portaJava = await criarPorta(fisica, "PortaJava", 8.8, sala + 0.7, "porta-java", ICONE_JAVA, 0xd64545);
const portaMatematica = await criarPorta(
  fisica,
  "PortaMatematica",
  -4.2,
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
  proximaCena: "vitoria",
});

const desafio = new Desafio({
  fisica,
  java,
  matematica,
  perguntas: [
    perguntaParaPlaca({ tag: "desafio-java", dono: "java", muro: muroJava }, "java"),
    perguntaParaPlaca({ tag: "desafio-java-2", dono: "java", muro: muroJava2 }, "java"),
    perguntaParaPlaca({ tag: "desafio-mat", dono: "matematica", muro: muroMat }, "matematica"),
    perguntaParaPlaca({ tag: "desafio-mat-2", dono: "matematica", muro: muroMat2 }, "matematica"),
  ],
});

const alavanca1 = new Alavanca({
  fisica,
  pessoas: [java, matematica],
  tag: "alavanca-mat",
  alvo: muroSalaMat,
  alavanca: alavancaMat,
});
const alavanca2 = new Alavanca({
  fisica,
  pessoas: [java, matematica],
  tag: "alavanca-java",
  alvo: muroSalaJava,
  alavanca: alavancaJava,
});

iniciarCiclo(
  nivel,
  [javaScript, matematicaScript, regras, desafio, alavanca1, alavanca2],
  [javaScript, matematicaScript],
);
