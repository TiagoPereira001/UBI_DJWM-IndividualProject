// Cena do nível 1, Aulas. Versão curta, de um só ecrã, do percurso descrito em MAPAS.md.
// Cima: Java, pelo laboratório. Baixo: Matemática, pelo corredor das teóricas.
import { criarRetangulo } from "../Materials/retangulo.js";
import { criarRotulo } from "../Materials/rotulo.js";
import { criarBotao } from "../Prefabs/botao.js";
import { criarFicha } from "../Prefabs/ficha.js";
import { criarFundo } from "../Prefabs/fundo.js";
import { criarPersonagem } from "../Prefabs/personagem.js";
import { criarPlataforma } from "../Prefabs/plataforma.js";
import { criarPorta } from "../Prefabs/porta.js";
import { criarElemento } from "../Prefabs/zona.js";
import { criarNivel, iniciarCiclo } from "../Scripts/Nivel.js";
import { addBoxCollider } from "../Scripts/Physics.js";
import { Player } from "../Scripts/Player.js";
import { RegrasAulas } from "../Scripts/RegrasAulas.js";
import { ScoreManager } from "../Scripts/ScoreManager.js";
import "./hud.css";

const IMAGEM_PORTAO = "assets/Sprites/Tiles/laserYellowVertical.png";

const nivel = await criarNivel();
const { fisica, mundo, chao } = nivel;

mundo.add(await criarFundo("UBI_Polo_Principal_02.jpg", "laboratório", "teóricas"));

// ---------- Chão ----------
chao.add(
  ...(await Promise.all([
    criarPlataforma("ChaoJavaA", -7.275, 1.6, 6.55, 0.4),
    criarPlataforma("ChaoJavaB", 4.075, 1.6, 12.95, 0.4),
    criarPlataforma("ChaoMatematicaA", -7.275, -2.8, 6.55, 1.6),
    criarPlataforma("ChaoMatematicaB", 4.075, -2.8, 12.95, 1.6),
    criarPlataforma("ParedeEsquerda", -10.7, 0, 0.3, 9.2),
    criarPlataforma("ParedeDireita", 10.7, 0, 0.3, 9.2),
  ])),
);
for (const plataforma of chao.children) addBoxCollider(fisica, plataforma);

// O bloco só cobre o que fica por baixo do chão. Não tem collider, porque ninguém lá chega.
const base = criarRetangulo(80, 12, 0x14171d);
base.position.set(0, -9.6, 1.2); // à frente das paredes, que descem mais do que o chão
mundo.add(base);

// ---------- Perigos: cada um pisa o seu elemento e morre no do outro ----------
mundo.add(
  await criarElemento(fisica, "FogoJava", -6.6, 1.975, 2, 0.35, "fogo"),
  await criarElemento(fisica, "PocoAguaJava", -3.2, 0.95, 1.6, 0.9, "agua"),
  await criarElemento(fisica, "FogoJava2", 2.7, 1.975, 1.8, 0.35, "fogo"),
  await criarElemento(fisica, "AguaMatematica", -6.6, -1.825, 2, 0.35, "agua"),
  await criarElemento(fisica, "PocoFogoMatematica", -3.2, -3.1, 1.6, 1, "fogo"),
);

// ---------- Botão e portão ----------
const botaoTPC = await criarBotao(fisica, "BotaoTPC", 2, -2, 1.4, "botao-tpc");
mundo.add(botaoTPC);

const portao = await criarPlataforma("Portao", 0.6, 3, 0.3, 2.4, IMAGEM_PORTAO, 1, 2.4 / 0.7);
portao.userData.tag = "portao"; // tag própria: encostar ao portão não é estar no chão
mundo.add(portao);
addBoxCollider(fisica, portao);

// ---------- Fichas classes: uma em cada caminho, a terceira atrás do portão ----------
mundo.add(
  await criarFicha(fisica, "class Main", -1.2, 2.3),
  await criarFicha(fisica, "class Aluno", -1.2, -1.5),
  await criarFicha(fisica, "class Exame", 5, 2.3),
);

// ---------- Portas: fechadas e sem efeito até haver três fichas ----------
const portaJava = await criarPorta(fisica, "PortaJava", 9.2, 2.5, "porta-java", "flagRed");
const portaMatematica = await criarPorta(
  fisica,
  "PortaMatematica",
  9.2,
  -1.3,
  "porta-matematica",
  "flagGreen",
);
mundo.add(portaJava, portaMatematica);

// ---------- Rótulos: dizem o que é cada coisa ----------
mundo.add(
  criarRotulo("fogo", -6.6, 2.5),
  criarRotulo("água", -3.2, 2.5),
  criarRotulo("fogo", 2.7, 2.5),
  criarRotulo("água", -6.6, -1.3),
  criarRotulo("fogo", -3.2, -1.3),
  criarRotulo("submeterTPC()", 2, -0.95),
  criarRotulo("portão", 0.6, 4.5),
  criarRotulo("porta do Java", 8.9, 3.5),
  criarRotulo("porta da Matemática", 8.3, -0.3),
);

// ---------- Personagens ----------
const java = await criarPersonagem(fisica, "Java", -9.6, 2.35, "java");
const matematica = await criarPersonagem(fisica, "Matematica", -9.6, -1.55, "matematica");
mundo.add(java, matematica);

// ---------- Scripts e ciclo de jogo ----------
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
const scripts = [
  javaScript,
  matematicaScript,
  regras,
  new ScoreManager(document.querySelector("#scoreValue")),
];

iniciarCiclo(nivel, scripts, [javaScript, matematicaScript]);
