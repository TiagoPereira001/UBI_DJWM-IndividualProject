# tens que programar

Jogo 2D de plataformas para dois personagens, controlados pelo mesmo jogador no mesmo teclado. Projeto prático individual da unidade curricular de Desenvolvimento de Jogos Web e Móveis, na Universidade da Beira Interior, feito com Three.js e o motor de física Rapier.

O Java e a Matemática raramente passam. Desta vez têm de passar os dois.

> **Estado:** três níveis, cada um com duas salas. Depois da prova de acesso abre-se um mapa para escolher Aulas, Exame ou Recurso. Há alçapões, alavancas (uma delas com `timeout`), caixas que seguram botões e um elevador que só existe enquanto alguém o segura. A segunda resposta errada manda repetir a sala.

## Como executar

É preciso ter o [Node.js](https://nodejs.org) (versão LTS).

```bash
npm install
```

```bash
npm run dev
```

Depois, abrir no browser o endereço indicado no terminal, por norma `http://localhost:5173/`.

Para gerar e experimentar a versão final:

```bash
npm run build
```

```bash
npm run preview
```

### Site temporário (`jogo.tiago.md`)

A build usa caminhos relativos (`base: "./"` em `vite.config.js`). O `Dockerfile` faz `npm run build` e serve o `dist` com nginx na porta 8080. No servidor pessoal, o Coolify constrói a partir deste repositório e o túnel Cloudflare publica `https://jogo.tiago.md` (sem login). É temporário: sai quando a cadeira acabar.

### Modo de depuração

Acrescentar `?debug` ao endereço de um nível, por exemplo `http://localhost:5173/scenes/level1.html?debug`. Aparecem as ferramentas das fichas: as caixas de colisão a verde, o painel Inspector para alterar a velocidade e o salto, e a hierarquia da cena na consola. Sem `?debug`, nada disto aparece.

Com `?tempo`, por exemplo `http://localhost:5173/scenes/level1.html?tempo`, aparece no canto um cronómetro com o tempo de jogo da sala. Só conta enquanto o jogo corre: a pausa e as perguntas das placas ficam de fora. Serve para mostrar o minuto por nível pedido no enunciado. O tempo de um nível é a soma das suas duas salas.

## Como se joga

| Personagem | Onde está | Andar | Saltar | Morre em |
| --- | --- | --- | --- | --- |
| Java (vermelho) | Laboratório, à esquerda | A e D | W | Água |
| Matemática (verde) | Teóricas, à direita | Setas | Seta para cima | Fogo |

Cada nível tem duas salas. Em cada sala, cada um desce o seu corredor, andar a andar, até à sala de baixo, e os dois têm de chegar à porta com o seu ícone. A chávena vermelha vai por cima do Java e a calculadora verde por cima da Matemática. Quem cai num buraco `null` também morre. No caminho de cada um há uma faixa do elemento que o mata e uma placa: a vermelha é uma pergunta de Java, a verde é uma conta. A resposta certa abre o muro. A errada deixa-o fechado. Pelo caminho há alçapões (a alavanca que abre a tampa está na outra ponta do andar), alavancas que abrem o corredor do outro, caixas que, em cima de um botão, o seguram sozinhas, e `e = new Elevador()`, que só existe enquanto alguém ou uma caixa segura o botão `e`. A tecla Esc abre o menu de pausa, com Continuar, Repetir a cadeira, Mapa e Voltar ao menu. «Repetir a cadeira» recomeça a sala onde se estava. Jogar, no menu, pede primeiro uma conta e uma escolha de Java.

### Nível 1: Aulas

Ensina o elemento de cada um, o salto, as placas, as alavancas, os alçapões e a caixa.

1. **Sala 1.** Cada um responde à sua placa, abre os seus alçapões e apanha uma ficha `classes`. A alavanca no corredor de um abre o muro do outro. A terceira ficha está na sala de baixo. Com 3/3, as portas abrem.
2. **Sala 2.** Na sala de baixo, a porta do Java está atrás de um portão que só abre com `submeterTPC()` premido. A Matemática empurra a caixa para cima do botão e o portão fica aberto.
3. Com os dois nas portas, aparece «Aulas concluídas».

### Nível 2: Exame

Traduz em jogo uma ideia de Programação Orientada a Objetos: uma referência `null` não aponta para nada, por isso não dá para lhe pisar em cima.

1. **Sala 1.** A Matemática segura `p = new Ponte()` e o Java atravessa o buraco `null`. Depois o Java segura `q = new Ponte()` e é ela que atravessa.
2. **Sala 2.** A Matemática segura `e = new Elevador()` e o elevador sobe o Java do fundo até ao topo. Lá em cima, ele abre-lhe o caminho até à caixa. Ela põe a caixa no segundo botão `e`, que mantém o elevador vivo, e sobe também. Os dois em cima de `implements TrabalhoDeGrupo` fazem nascer as portas.
3. Aparece «Ainda vais a recurso».

### Nível 3: Recurso

1. **Sala 1.** É a ideia do Exame com `r = new Ponte()` e `s = new Escada()`. O caminho da Matemática até ao botão `r` abre com uma alavanca `timeout`, só durante 6 segundos.
2. **Sala 2.** A Matemática põe uma caixa no botão `e` e puxa outro `timeout`, que abre o último muro do Java. Na sala de baixo, o Java põe a segunda caixa no botão `t` e o portão até ao poço abre. Os dois sobem no elevador.
3. Aparece «Programaste bem».

O salto a correr cobre cerca de 4 unidades. Os buracos `null` têm 4,6, por isso não se saltam. O percurso de cada sala está descrito em [`docs/MAPAS.md`](docs/MAPAS.md). Os três níveis foram jogados até ao fim por um bot (ver [Verificação](#verificação)).

## Arquitetura

O projeto segue a estrutura das fichas da cadeira: cada cena é uma página HTML com o seu ficheiro JavaScript, e o comportamento está em scripts ligados aos objetos do jogo.

```text
├── index.html           redireciona para scenes/index.html
├── scenes/              uma página HTML por cena (ficha 3)
│   ├── index.html       menu e prova de acesso
│   ├── mapa.html …      mapa, níveis, entre-níveis, vitória, derrota, apoio
├── docs/                MAPAS, FICHAS, REFERENCIAS
├── vite.config.js       lista de cenas da build
├── public/assets
│   ├── Fonts        Space Grotesk e JetBrains Mono (OFL)
│   ├── Sprites      personagens, tiles, ícones
│   └── Sounds       efeitos sonoros
└── src
    ├── Animation    estados de animação: idle, run e jump
    ├── Materials    criam o aspeto: sprites e retângulos
    ├── Prefabs      moldes: plataforma, zona, botão, porta, personagem, ficha, fundo
    ├── Scenes       lógica por página (sala.js tem o arranque comum das salas), CSS do menu e do HUD
    └── Scripts      comportamento e sistemas do jogo
```

### Scripts principais

| Ficheiro | Responsabilidade |
| --- | --- |
| `Nivel.js` | Renderer, câmara, cena, física e ciclo de jogo, comuns aos níveis |
| `Physics.js` | Ligação entre o Three.js e o Rapier: corpos, colliders, eventos e sincronização |
| `Input.js` | Leitura do teclado, com um eixo para cada personagem |
| `Player.js` | Movimento e salto de uma personagem |
| `Regras.js` | Regras comuns: quem morre em quê e quando o nível acaba |
| `RegrasAulas.js`, `RegrasExame.js`, `RegrasRecurso.js`, `RegrasElevador.js` | Puzzle de cada sala, por herança de `Regras`. `RegrasElevador` serve as salas 2 do Exame e do Recurso |
| `Elevador.js` | `e = new Elevador()`: move a plataforma entre paragens enquanto está segura |
| `ScoreManager.js`, `FichaPickup.js` | Contagem e recolha das fichas `classes` |
| `Pausa.js` | Menu de pausa: com ele aberto, o ciclo de jogo não avança |
| `Desafio.js` | Placa no chão e painel da pergunta. A segunda resposta errada abre a derrota. Enquanto a pergunta está aberta, o ciclo não avança |
| `Alavanca.js` | Sensor que abre um muro ou uma tampa. Com duração, é um `timeout` e volta a fechar |
| `Sons.js` | Efeitos sonoros do jogo |
| `Animation/AnimadorPersonagem.js` | Troca a imagem da personagem conforme o estado: idle, run ou jump |
| `SceneManager.js` | Mudança de página |
| `PhysicsDebug.js` | Desenho das caixas de colisão, só em modo de depuração |

### Ciclo de jogo

A física corre sempre a 50 passos por segundo, seja qual for a frequência do monitor. Assim, o jogo comporta-se da mesma forma em qualquer computador.

```text
a cada frame
│
├─ update()                 lê o teclado e decide o salto
│
├─ enquanto houver tempo acumulado, em passos de 1/50 s
│  ├─ fixedUpdate()         aplica o movimento e as regras do nível
│  ├─ fisica.step()         avança a física
│  └─ handleCollisions()    avisa os scripts, por exemplo ao apanhar uma ficha
│
├─ syncPhysics()            copia as posições da física para os gráficos
└─ renderer.render()        desenha a cena
```

### Decisões técnicas

- **Corpos dinâmicos.** As personagens andam com `setLinvel` e saltam com `applyImpulse`, como nas fichas, em vez de usarem um controlador cinemático.
- **Um salto só.** A ficha 5 ensina o salto duplo, mas aqui ele deixaria atravessar os buracos `null` pelo ar e estragava o puzzle.
- **Chão confirmado pela direção do contacto.** Saltar só é possível quando o contacto empurra para cima. Assim, encostar a uma parede não conta como estar no chão.
- **Sensores lidos a cada passo.** Um botão precisa de saber se continua premido, por isso usa `intersectionPairsWith`. As fichas, que só precisam do instante do toque, usam eventos.
- **Herança nas regras.** `Regras` trata do que é comum e cada nível só escreve o seu puzzle em `atualizarPuzzle`.
- **Elevador cinemático.** É o único corpo cinemático: a posição vem do código, para subir sem cair e empurrar quem vai em cima. As personagens e as caixas continuam dinâmicas.
- **Corredores em ziguezague.** Cada andar vai de parede a parede, com a abertura alternada. No templo antigo, de lajes alternadas, descia-se de laje em laje junto à mesma linha, e cada nível acabava em 6 segundos.
- **Câmara parada.** Os dois jogam no mesmo ecrã, por isso a câmara mostra o nível inteiro em vez de seguir uma personagem.
- **Colisão independente da imagem.** A caixa de colisão das personagens tem medidas próprias, mais pequenas do que o sprite, para as zonas transparentes da imagem não contarem como corpo.

## Uso de IA

A maior parte da construção das plataformas foi feita com ajuda de IA: as funções de `src/Prefabs/construcao.js` e a disposição das lajes, muros e alçapões de cada sala (`src/Scenes/level*.js`). Depois foi revista, afinada e testada à mão. Os ficheiros em causa têm uma nota no início a dizer isto. Nenhum asset (imagem, som, ícone ou letra) foi gerado por IA.

## Assets

Tudo o que se vê e se ouve vem de ficheiros já publicados na internet, sem nada gerado por IA: sprites e sons da Kenney, em CC0, e os ícones de Delapouite, em CC BY 3.0. O fundo é o azulejo do chão. As fotografias da UBI de 2007 continuam na pasta, mas já não aparecem no jogo. O autor, a ligação e a licença de cada ficheiro estão em [`docs/REFERENCIAS.md`](docs/REFERENCIAS.md) e, de forma resumida, na página de créditos do jogo.

## Verificação

Testado em 2026-11-30 com o código real do jogo no Chromium, com teclas premidas a sério por um bot que conhece o caminho. O bot move uma personagem de cada vez, como quem joga sozinho no teclado, e responde certo às placas. O tempo é o de `?tempo`: não conta as perguntas nem a pausa. É o mínimo para quem já sabe o caminho, não o tempo de quem joga pela primeira vez.

| Nível | Sala 1 | Sala 2 | Total | Acaba em |
| --- | --- | --- | --- | --- |
| Aulas | 34,0 s | 32,4 s | 66,4 s | «Aulas concluídas», com 3/3 fichas |
| Exame | 26,6 s | 42,9 s | 69,5 s | «Ainda vais a recurso» |
| Recurso | 26,7 s | 72,9 s | 99,6 s | «Programaste bem» |

| Teste negativo | Resultado |
| --- | --- |
| Salto a correr sobre o buraco `null` p do Exame | O Java cai e morre |
| Largar o botão `e` com o Java a meio da subida | O elevador volta a `null`, o Java cai no poço e morre |
| Morrer na sala 2 do Exame e carregar em «Repetir a cadeira» | Recomeça a sala 2, não a 1 |
| Puxar a alavanca `timeout` do Recurso | O muro abre e volta a fechar 6 s depois |
| Caixa em cima de `submeterTPC()`, sem ninguém | O portão do Java abre |
| `npm run build` | Sem erros, com as 15 páginas |

Os testes usaram ficheiros temporários, que não fazem parte do projeto. Por isso, não há testes automáticos para correr no repositório. Ninguém jogou ainda estas salas à mão.

## Trabalho em falta

| Requisito do enunciado | O que falta |
| --- | --- |
| Créditos completos | Confirmar a lista de professores |
| Assets não partilhados entre alunos | O enunciado considera plágio dois alunos usarem os mesmos assets, e os pacotes da Kenney são populares. Confirmar com o docente ou trocar por outros |
| Entrega | Publicar o `dist` num servidor e submeter o link no Moodle |

## Documentação

| Ficheiro | Conteúdo |
| --- | --- |
| [`docs/MAPAS.md`](docs/MAPAS.md) | Percurso de cada nível, sala a sala |
| [`docs/FICHAS.md`](docs/FICHAS.md) | Comparação do código com as fichas 1 a 5 |
| [`docs/REFERENCIAS.md`](docs/REFERENCIAS.md) | Bibliotecas, documentação consultada e assets |
| [`apresentacao/`](apresentacao/) | Apresentação em LaTeX (Beamer), 15 slides: o jogo, a arquitetura e as partes principais do código. Compila com `tectonic apresentacao.tex` ou XeLaTeX |

## Autoria

- **Aluno:** Tiago Pereira, n.º 55019
- **Ano curricular:** 3.º ano
- **Curso:** Informática Web, Móvel e na Nuvem
- **Disciplina:** Desenvolvimento de Jogos Web e Móveis
- **Docente indicado no enunciado:** Nuno Carapito
- **Instituição:** Universidade da Beira Interior
