/**
 * Banco de perguntas de Java e Matemática.
 * Em cada prova ou placa sorteia-se uma pergunta e embaralham-se as opções,
 * para a resposta certa não ficar sempre no mesmo sítio.
 */

/** @typedef {{ texto: string, opcoes: string[], certa: number }} EntradaPergunta */

/** @type {EntradaPergunta[]} */
const JAVA = [
  {
    texto: "Em Java, o que cria um objeto novo?",
    opcoes: ["null", "new", "return", "class"],
    certa: 1,
  },
  {
    texto: "Qual destas linhas cria um objeto?",
    opcoes: ["Conta c;", "c = new Conta();", "c = null;", "void Conta()"],
    certa: 1,
  },
  {
    texto: "O que é uma referência null?",
    opcoes: ["o número zero", "não aponta para objeto nenhum", "uma lista vazia", "um erro de sintaxe"],
    certa: 1,
  },
  {
    texto: "Chamar um método numa referência null provoca…",
    opcoes: ["NullPointerException", "um aviso e o programa segue", "devolve zero", "compila na mesma"],
    certa: 0,
  },
  {
    texto: "Em POO, encapsulamento serve para…",
    opcoes: ["esconder detalhes internos", "tornar tudo public", "apagar classes", "substituir o main"],
    certa: 0,
  },
  {
    texto: "Uma subclasse herda de outra com a palavra…",
    opcoes: ["implements", "extends", "import", "package"],
    certa: 1,
  },
  {
    texto: "Um método sem valor de retorno declara-se com…",
    opcoes: ["null", "void", "empty", "none"],
    certa: 1,
  },
  {
    texto: "private num atributo significa que…",
    opcoes: ["só a própria classe o usa", "qualquer classe o usa", "só o main o usa", "fica null"],
    certa: 0,
  },
  {
    texto: "Qual destes tipos guarda texto?",
    opcoes: ["int", "boolean", "String", "double"],
    certa: 2,
  },
  {
    texto: "Para comparar o conteúdo de duas String usa-se…",
    opcoes: ["==", "equals", "compare", "="],
    certa: 1,
  },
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
];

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
  const base = banco[Math.floor(Math.random() * banco.length)];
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
