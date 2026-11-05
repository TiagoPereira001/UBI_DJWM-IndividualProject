// Cena do nível 2, Exame. Versão curta, de um só ecrã, do percurso descrito em MAPAS.md.
// Cada um segura o `new` da ponte do outro. No fim, os dois têm de juntar-se no mesmo botão.
import { criarRetangulo } from "../Materials/retangulo.js";
import { criarRotulo } from "../Materials/rotulo.js";
import { criarBotao } from "../Prefabs/botao.js";
import { criarFundo } from "../Prefabs/fundo.js";
import { criarPersonagem } from "../Prefabs/personagem.js";
import { criarPlataforma } from "../Prefabs/plataforma.js";
import { criarPorta } from "../Prefabs/porta.js";
import { criarElemento, criarZona } from "../Prefabs/zona.js";
import { criarNivel, iniciarCiclo } from "../Scripts/Nivel.js";
import { addBoxCollider, definirAtivo } from "../Scripts/Physics.js";
import { Player } from "../Scripts/Player.js";
import { RegrasExame } from "../Scripts/RegrasExame.js";
import "./hud.css";

const COR_BURACO = 0x0b0d12;
const IMAGEM_PONTE = "assets/Sprites/Tiles/beamNarrow.png";
const IMAGEM_BARREIRA = "assets/Sprites/Tiles/laserYellowVertical.png";

const nivel = await criarNivel();
const { fisica, mundo, chao } = nivel;

mundo.add(
  await criarFundo("UBI_Biblioteca_principal.jpg", "corredor do Java", "corredor da Matemática"),
);

// ---------- Chão ----------
chao.add(
  ...(await Promise.all([
    criarPlataforma("ChaoJavaA", -7.425, 1.6, 6.25, 0.4),
    criarPlataforma("ChaoJavaB", 2.7, 1.6, 4.6, 0.4),
    criarPlataforma("ChaoMatematicaA", -5.775, -2.8, 9.55, 1.6),
    criarPlataforma("ChaoMatematicaB", 7.125, -2.8, 6.85, 1.6),
    criarPlataforma("ParedeEsquerda", -10.7, 0, 0.3, 9.2),
    criarPlataforma("ParedeDireita", 10.7, 0, 0.3, 9.2),
  ])),
);
for (const plataforma of chao.children) addBoxCollider(fisica, plataforma);

const base = criarRetangulo(80, 12, 0x14171d);
base.position.set(0, -9.6, 1.2); // à frente das paredes, que descem mais do que o chão
mundo.add(base);

// ---------- Buracos null: o sensor fica no fundo, por isso quem cai morre ----------
mundo.add(
  criarZona(fisica, "NullP", -1.95, 1.05, 4.7, 0.7, COR_BURACO, "vazio"),
  criarZona(fisica, "NullQ", 1.35, -3.1, 4.7, 1, COR_BURACO, "vazio"),
);

// ---------- Elementos: cada um atravessa o seu sem dano ----------
mundo.add(
  await criarElemento(fisica, "FogoJava", -7.2, 1.975, 2, 0.35, "fogo"),
  await criarElemento(fisica, "AguaMatematica", -7.6, -1.825, 2, 0.35, "agua"),
);

// ---------- Pontes: começam a null, e o script RegrasExame instancia-as ----------
const ponteP = await criarPlataforma("PonteP", -1.95, 1.6, 4.7, 0.4, IMAGEM_PONTE, 4.7 / 0.7, 1);
const ponteQ = await criarPlataforma("PonteQ", 1.35, -2.2, 4.7, 0.4, IMAGEM_PONTE, 4.7 / 0.7, 1);
mundo.add(ponteP, ponteQ);
addBoxCollider(fisica, ponteP);
addBoxCollider(fisica, ponteQ);
definirAtivo(ponteP, false);
definirAtivo(ponteQ, false);

// ---------- Botões ----------
const botaoQ = await criarBotao(fisica, "BotaoQ", 2.7, 1.8, 1.4, "botao-q");
const botaoP = await criarBotao(fisica, "BotaoP", -3.6, -2, 1.4, "botao-p");
const botaoGrupo = await criarBotao(fisica, "BotaoGrupo", 7.65, -2, 2.2, "botao-grupo");
mundo.add(botaoP, botaoQ, botaoGrupo);

// ---------- Fim do corredor do Java: abre quando a Matemática chega à zona final ----------
const barreira = await criarPlataforma("Barreira", 4.85, 3, 0.3, 2.4, IMAGEM_BARREIRA, 1, 2.4 / 0.7);
barreira.userData.tag = "barreira"; // tag própria: encostar aqui não é estar no chão
mundo.add(barreira);
addBoxCollider(fisica, barreira);

const chegada = criarZona(fisica, "Chegada", 7.125, -1.3, 6.85, 1.4, 0x000000, "chegada");
chegada.visible = false;
mundo.add(chegada);

// ---------- Portas: só nascem com exame = new Exame() ----------
const portaJava = await criarPorta(fisica, "PortaJava", 5.5, -1.3, "porta-java", "flagRed");
const portaMatematica = await criarPorta(
  fisica,
  "PortaMatematica",
  9.5,
  -1.3,
  "porta-matematica",
  "flagGreen",
);
definirAtivo(portaJava, false);
definirAtivo(portaMatematica, false);
mundo.add(portaJava, portaMatematica);

// ---------- Rótulos ----------
mundo.add(
  criarRotulo("fogo", -7.2, 2.5),
  criarRotulo("água", -7.6, -1.3),
  criarRotulo("buraco p", -1.95, 2.5),
  criarRotulo("buraco q", 1.35, -1.3),
  criarRotulo("p = new Ponte()", -3.6, -0.75, 0.28),
  criarRotulo("q = new Ponte()", 2.7, 3.05, 0.28),
  criarRotulo("espera pela Matemática", 4.2, 4.5, 0.26),
  criarRotulo("implements TrabalhoDeGrupo", 7.65, -0.25, 0.28),
);

// ---------- Personagens ----------
const java = await criarPersonagem(fisica, "Java", -9.6, 2.35, "java");
const matematica = await criarPersonagem(fisica, "Matematica", -9.6, -1.55, "matematica");
mundo.add(java, matematica);

// ---------- Scripts e ciclo de jogo ----------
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
  barreira,
  botaoP,
  botaoQ,
  botaoGrupo,
  cenaAtual: "level2",
  proximaCena: "vitoria",
});
const scripts = [javaScript, matematicaScript, regras];

iniciarCiclo(nivel, scripts, [javaScript, matematicaScript]);
