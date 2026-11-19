// Cena do nível 3, Recurso. O templo fica mais partido: a ponte do Java
// e o degrau da Matemática só existem enquanto o outro segura o botão.
import { criarBotao } from "../Prefabs/botao.js";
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

await faixa(fisica, mundo, "Agua1", 6.6, 0.3, 0.85, "agua");
await faixa(fisica, mundo, "Fogo1", -3.6, 3.3, 0.85, "fogo");
await faixa(fisica, mundo, "Agua2", 2.2, -1.2, 0.8, "agua");
await faixa(fisica, mundo, "Fogo2", -1.4, -2.7, 0.8, "fogo");
await faixa(fisica, mundo, "Agua3", 8.4, -2.7, 0.75, "agua");

const muroJava = await muro(fisica, mundo, "MuroJava", 8.6, -2.7);
criarPlaca(fisica, mundo, "PlacaJava", 7.2, -2.7, "desafio-java", 0xd64545, 1.3);
const muroMat = await muro(fisica, mundo, "MuroMat", -3.6, -2.7);
criarPlaca(fisica, mundo, "PlacaMat", -1.5, -2.7, "desafio-mat", 0x2a9d8f, 1.3);

const botaoR = await criarBotao(fisica, "BotaoR", -4.0, 3.3, 1.4, "botao-r");
const botaoS = await criarBotao(fisica, "BotaoS", 6.2, -2.7, 1.4, "botao-s");
mundo.add(botaoR, botaoS);

const sala = -5.15;
await macico(fisica, chao, "SalaFinal", 0, sala, 20.4, 0.5);
const chegada = criarZona(fisica, "Chegada", 0, sala + 0.6, 18, 1.2, 0x000000, "chegada");
chegada.visible = false;
mundo.add(chegada);

const portaJava = await criarPorta(fisica, "PortaJava", 8.6, sala + 0.7, "porta-java", ICONE_JAVA, 0xd64545);
const portaMatematica = await criarPorta(
  fisica,
  "PortaMatematica",
  -8.4,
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
    {
      tag: "desafio-java",
      dono: "java",
      muro: muroJava,
      pergunta: "Chamar um método numa referência null provoca…",
      opcoes: ["NullPointerException", "um aviso e o programa segue", "devolve zero"],
      certa: 0,
    },
    {
      tag: "desafio-mat",
      dono: "matematica",
      muro: muroMat,
      pergunta: "Quanto é 2³ + 3²?",
      opcoes: ["13", "17", "12", "15"],
      certa: 1,
    },
  ],
});

iniciarCiclo(nivel, [javaScript, matematicaScript, regras, desafio], [javaScript, matematicaScript]);
