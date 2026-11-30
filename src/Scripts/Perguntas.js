/**
 * Banco alargado de perguntas de Java e Matemática.
 * Em cada prova ou placa sorteia-se uma pergunta e embaralham-se as opções.
 * Evita repetir as últimas perguntas do mesmo tema na mesma sessão.
 */

/** @typedef {{ texto: string, opcoes: string[], certa: number }} EntradaPergunta */

/** @type {EntradaPergunta[]} */
const JAVA = [
  { texto: "Em Java, o que cria um objeto novo?", opcoes: ["null", "new", "return", "class"], certa: 1 },
  { texto: "Qual destas linhas cria um objeto?", opcoes: ["Conta c;", "c = new Conta();", "c = null;", "void Conta()"], certa: 1 },
  { texto: "O que é uma referência null?", opcoes: ["o número zero", "não aponta para objeto nenhum", "uma lista vazia", "um erro de sintaxe"], certa: 1 },
  { texto: "Chamar um método numa referência null provoca…", opcoes: ["NullPointerException", "um aviso e o programa segue", "devolve zero", "compila na mesma"], certa: 0 },
  { texto: "Em POO, encapsulamento serve para…", opcoes: ["esconder detalhes internos", "tornar tudo public", "apagar classes", "substituir o main"], certa: 0 },
  { texto: "Uma subclasse herda de outra com a palavra…", opcoes: ["implements", "extends", "import", "package"], certa: 1 },
  { texto: "Um método sem valor de retorno declara-se com…", opcoes: ["null", "void", "empty", "none"], certa: 1 },
  { texto: "private num atributo significa que…", opcoes: ["só a própria classe o usa", "qualquer classe o usa", "só o main o usa", "fica null"], certa: 0 },
  { texto: "Qual destes tipos guarda texto?", opcoes: ["int", "boolean", "String", "double"], certa: 2 },
  { texto: "Para comparar o conteúdo de duas String usa-se…", opcoes: ["==", "equals", "compare", "="], certa: 1 },
  { texto: "Uma interface em Java declara-se com…", opcoes: ["class", "interface", "struct", "module"], certa: 1 },
  { texto: "Uma classe que cumpre uma interface usa…", opcoes: ["extends", "implements", "import", "throws"], certa: 1 },
  { texto: "O construtor tem o mesmo nome…", opcoes: ["do pacote", "da classe", "do main", "do ficheiro .class"], certa: 1 },
  { texto: "this dentro de um método refere…", opcoes: ["a classe pai", "o objeto atual", "o método main", "null"], certa: 1 },
  { texto: "super serve para…", opcoes: ["aceder à superclasse", "criar threads", "fechar ficheiros", "imprimir no ecrã"], certa: 0 },
  { texto: "Um array em Java tem tamanho…", opcoes: ["fixo na criação", "ilimitado", "só com ArrayList", "sempre 10"], certa: 0 },
  { texto: "Qual é o índice do primeiro elemento de um array?", opcoes: ["1", "0", "-1", "length"], certa: 1 },
  { texto: "int x = 3 / 2; em Java dá…", opcoes: ["1.5", "1", "2", "erro de compilação"], certa: 1 },
  { texto: "boolean em Java guarda…", opcoes: ["0 ou 1 só", "true ou false", "texto", "números reais"], certa: 1 },
  { texto: "Um método static pertence…", opcoes: ["a cada objeto", "à classe", "só ao main", "ao pacote"], certa: 1 },
  { texto: "public class Conta tem de estar num ficheiro…", opcoes: ["Main.java", "Conta.java", "conta.txt", "qualquer nome"], certa: 1 },
  { texto: "Sobreposição (override) acontece quando…", opcoes: ["a subclasse redefine um método", "há dois mains", "se usa new duas vezes", "o atributo é private"], certa: 0 },
  { texto: "Um atributo final…", opcoes: ["pode mudar sempre", "não pode ser reatribuído", "é sempre null", "só existe em interfaces"], certa: 1 },
  { texto: "try / catch serve para…", opcoes: ["tratar exceções", "criar objetos", "herdar classes", "comparar Strings"], certa: 0 },
  { texto: "Qual palavra-chave impede herança de uma classe?", opcoes: ["static", "final", "private", "abstract"], certa: 1 },
  { texto: "Uma classe abstract…", opcoes: ["não pode ser instanciada com new", "não tem métodos", "é sempre interface", "só tem main"], certa: 0 },
  { texto: "System.out.println imprime e…", opcoes: ["fica na mesma linha", "muda de linha", "apaga o ecrã", "devolve String"], certa: 1 },
  { texto: "O ponto de entrada de um programa Java é…", opcoes: ["run()", "main", "start", "init"], certa: 1 },
  { texto: "List e ArrayList fazem parte de…", opcoes: ["java.io", "java.util", "java.lang.Math", "javax.swing"], certa: 1 },
  { texto: "Cast de double para int…", opcoes: ["arredonda sempre para cima", "corta a parte decimal", "dá erro sempre", "multiplica por 10"], certa: 1 },
];

/** @type {EntradaPergunta[]} */
const MATEMATICA = [
  { texto: "Quanto é 6 × 7?", opcoes: ["36", "42", "48", "56"], certa: 1 },
  { texto: "Quanto é 9 × 6?", opcoes: ["45", "54", "56", "63"], certa: 1 },
  { texto: "Quanto é 15 − 4 × 2?", opcoes: ["22", "7", "11", "14"], certa: 1 },
  { texto: "Quanto é 2³ + 3²?", opcoes: ["13", "17", "12", "15"], certa: 1 },
  { texto: "Quanto é 12 ÷ 3 + 4?", opcoes: ["8", "2", "16", "7"], certa: 0 },
  { texto: "Quanto é 5² − 9?", opcoes: ["16", "14", "34", "11"], certa: 0 },
  { texto: "Quanto é 3 × (2 + 5)?", opcoes: ["21", "11", "16", "35"], certa: 0 },
  { texto: "Quanto é 100 − 37?", opcoes: ["73", "63", "67", "77"], certa: 0 },
  { texto: "Quanto é 8 × 8?", opcoes: ["56", "64", "72", "48"], certa: 1 },
  { texto: "Quanto é 1/2 + 1/4?", opcoes: ["1/6", "2/6", "3/4", "1/8"], certa: 2 },
  { texto: "Quanto é 7 × 8?", opcoes: ["54", "56", "58", "64"], certa: 1 },
  { texto: "Quanto é 81 ÷ 9?", opcoes: ["8", "9", "7", "11"], certa: 1 },
  { texto: "Quanto é 4³?", opcoes: ["12", "16", "64", "32"], certa: 2 },
  { texto: "Quanto é √49?", opcoes: ["6", "7", "8", "9"], certa: 1 },
  { texto: "Quanto é 2/5 + 1/5?", opcoes: ["3/10", "3/5", "2/25", "1/2"], certa: 1 },
  { texto: "Quanto é 20% de 50?", opcoes: ["5", "10", "15", "20"], certa: 1 },
  { texto: "Quanto é (−3) × (−4)?", opcoes: ["−12", "12", "−7", "7"], certa: 1 },
  { texto: "Quanto é 15% de 200?", opcoes: ["15", "20", "30", "35"], certa: 2 },
  { texto: "Quanto é 9 + 12 ÷ 3?", opcoes: ["7", "13", "15", "21"], certa: 1 },
  { texto: "Quanto é o perímetro de um quadrado de lado 5?", opcoes: ["10", "20", "25", "15"], certa: 1 },
  { texto: "Quanto é a área de um retângulo 4×6?", opcoes: ["20", "24", "10", "48"], certa: 1 },
  { texto: "Quanto é 2⁵?", opcoes: ["10", "16", "32", "64"], certa: 2 },
  { texto: "Quanto é 3/4 − 1/4?", opcoes: ["1/2", "2/8", "1/4", "2/4"], certa: 0 },
  { texto: "Se x + 5 = 12, quanto é x?", opcoes: ["5", "7", "17", "6"], certa: 1 },
  { texto: "Se 2x = 18, quanto é x?", opcoes: ["8", "9", "16", "36"], certa: 1 },
  { texto: "Quanto é a média de 4, 6 e 8?", opcoes: ["5", "6", "7", "18"], certa: 1 },
  { texto: "Quanto é 45° + 45°?", opcoes: ["45°", "90°", "180°", "60°"], certa: 1 },
  { texto: "Quanto é 0,5 × 0,2?", opcoes: ["0,1", "1", "0,01", "0,7"], certa: 0 },
  { texto: "Quanto é 11²?", opcoes: ["111", "121", "131", "22"], certa: 1 },
  { texto: "Quanto é 1000 ÷ 25?", opcoes: ["25", "40", "50", "4"], certa: 1 },
];

/** Índices recentemente usados por tema (evita eco imediato). */
const recentes = { java: /** @type {number[]} */ ([]), matematica: /** @type {number[]} */ ([]) };
const MAX_RECENTES = 10;

/**
 * Embaralha uma cópia do array (Fisher–Yates).
 * @template T
 * @param {T[]} lista
 * @returns {T[]}
 */
function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/**
 * Sorteia uma pergunta do tema e embaralha as opções, recalculando o índice certo.
 * @param {"java"|"matematica"} tema
 * @returns {{ pergunta: string, opcoes: string[], certa: number }}
 */
export function sortearPergunta(tema) {
  const banco = tema === "java" ? JAVA : MATEMATICA;
  const usados = recentes[tema];
  let indices = banco.map((_, i) => i).filter((i) => !usados.includes(i));
  if (indices.length === 0) {
    recentes[tema] = [];
    indices = banco.map((_, i) => i);
  }
  const escolhido = indices[Math.floor(Math.random() * indices.length)];
  recentes[tema].push(escolhido);
  if (recentes[tema].length > MAX_RECENTES) recentes[tema].shift();

  const base = banco[escolhido];
  const pares = base.opcoes.map((texto, indice) => ({ texto, certo: indice === base.certa }));
  const misturados = embaralhar(pares);
  return {
    pergunta: base.texto,
    opcoes: misturados.map((p) => p.texto),
    certa: misturados.findIndex((p) => p.certo),
  };
}

/**
 * Monta o objeto que o Desafio espera, com texto sorteado.
 * @param {object} base tag, dono e muro fixos da placa
 * @param {"java"|"matematica"} tema
 */
export function perguntaParaPlaca(base, tema) {
  const sorteada = sortearPergunta(tema);
  return {
    ...base,
    pergunta: sorteada.pergunta,
    opcoes: sorteada.opcoes,
    certa: sorteada.certa,
    resolvida: false,
  };
}
