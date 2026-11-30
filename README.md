# tens que programar

Jogo 2D de plataformas para dois personagens, controlados pelo mesmo jogador no mesmo teclado. Projeto prático individual da unidade curricular de Desenvolvimento de Jogos Web e Móveis, na Universidade da Beira Interior, feito com Three.js e o motor de física Rapier.

O Java e a Matemática raramente passam. Desta vez têm de passar os dois.

> **Estado:** três salas num templo de lajes. Depois da prova de acesso abre-se um mapa para escolher Aulas, Exame ou Recurso. No Recurso há uma alavanca e uma caixa. A segunda resposta errada manda repetir.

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

## Como se joga

| Personagem | Onde está | Andar | Saltar | Morre em |
| --- | --- | --- | --- | --- |
| Java (vermelho) | Corredor de cima | A e D | W | Água |
| Matemática (verde) | Corredor de baixo | Setas | Seta para cima | Fogo |

Os dois têm de chegar à porta com o seu ícone. A chávena vermelha vai por cima do Java e a calculadora verde por cima da Matemática. Quem cai num buraco `null` também morre. No caminho de cada um há uma faixa do elemento que o mata e uma placa: a vermelha é uma pergunta de Java, a verde é uma conta. A resposta certa abre o muro. A errada deixa-o fechado. A tecla Esc abre o menu de pausa, com Continuar, Repetir a cadeira e Voltar ao menu. Jogar, no menu, pede primeiro uma conta e uma escolha de Java.

### Nível 1: Aulas

Ensina o elemento de cada um, o salto e o botão premido.

1. Os dois começam juntos na laje de cima e descem o templo, de laje em laje.
2. Cada um pisa a sua placa e responde. A certa abre o muro. A Matemática fica em cima de `submeterTPC()`, na sala do fundo, e o portão do Java abre.
3. O Java passa o portão, apanha a terceira ficha e os dois saltam para a sua porta.
4. Com as três fichas, as portas abrem.
5. Com os dois lá dentro, aparece «Aulas concluídas», e o botão segue para o Exame.

### Nível 2: Exame

Traduz em jogo uma ideia de Programação Orientada a Objetos: uma referência `null` não aponta para nada, por isso não dá para lhe pisar em cima.

1. A Matemática segura `p = new Ponte()`, e nasce a ponte do Java.
2. O Java atravessa, segura `q = new Ponte()`, e nasce a ponte da Matemática.
3. Cada um responde à placa antes da porta. Com os dois já do outro lado, as portas abrem.
4. Aparece «Ainda vais a recurso».

### Nível 3: Recurso

A subida repete a ideia e acrescenta um salto. O degrau do meio da Matemática só existe enquanto o Java segura `s = new Escada()`. Se ele sair do botão antes de ela chegar ao chão do fim, o degrau desaparece.

O salto chega para o intervalo entre degraus, mas não para os buracos `null`. Os três níveis foram jogados até ao fim por um bot (ver [Verificação](#verificação)).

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
    ├── Scenes       lógica por página, mais o CSS do menu e do HUD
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
| `RegrasAulas.js`, `RegrasExame.js`, `RegrasRecurso.js` | Puzzle de cada nível, por herança de `Regras` |
| `ScoreManager.js`, `FichaPickup.js` | Contagem e recolha das fichas `classes` |
| `Pausa.js` | Menu de pausa: com ele aberto, o ciclo de jogo não avança |
| `Desafio.js` | Placa no chão e painel da pergunta. A segunda resposta errada abre a derrota. Enquanto a pergunta está aberta, o ciclo não avança |
| `Alavanca.js` | Sensor que, uma vez, abre um muro |
| `Sons.js` | Efeitos sonoros do jogo |
| `Animation/AnimadorPersonagem.js` | Troca a imagem da personagem conforme o estado: idle, run ou jump |
| `SceneManager.js`, `MainMenu.js` | Mudança de página e menu principal |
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
- **Câmara parada.** Os dois jogam no mesmo ecrã, por isso a câmara mostra o nível inteiro em vez de seguir uma personagem.
- **Colisão independente da imagem.** A caixa de colisão das personagens tem medidas próprias, mais pequenas do que o sprite, para as zonas transparentes da imagem não contarem como corpo.

## Assets

Tudo o que se vê e se ouve vem de ficheiros já publicados na internet, sem nada gerado por IA: sprites e sons da Kenney, em CC0, e os ícones de Delapouite, em CC BY 3.0. O fundo é o azulejo do chão. As fotografias da UBI de 2007 continuam na pasta, mas já não aparecem no jogo. O autor, a ligação e a licença de cada ficheiro estão em [`docs/REFERENCIAS.md`](docs/REFERENCIAS.md) e, de forma resumida, na página de créditos do jogo.

## Verificação

Os níveis foram testados em 2026-11-10 com o código real do jogo, teclas simuladas e frames de 20 ms avançados um a um. Um bot fez cada percurso sem hesitar, por isso os tempos são o mínimo possível, não o tempo de quem joga pela primeira vez.

| Teste | Resultado |
| --- | --- |
| Percurso completo das Aulas | Chega a «Aulas concluídas», com 3/3 fichas, em 5,5 s |
| Percurso completo do Exame | Chega a «Ainda vais a recurso» em 5,7 s |
| Percurso completo do Recurso | Chega a «Programaste bem» em 6 s |
| Saltar o buraco `null` do Exame sem ponte | A Matemática cai e morre |
| Matemática a tentar chegar ao fim do Recurso sem o degrau `s` | Cai no fogo e morre |
| Consola do browser | Sem erros |
| `npm run build` | Sem erros, com as 10 páginas |

Antes da correção de 2026-11-10, o Recurso não se completava: o buraco `null` do Java ficava tão perto do degrau `s` que a Matemática morria ao subir para ele. O corredor dela no Recurso desceu 1,2 unidades.

Os testes de 2026-11-05 cobriram a pausa, a animação, a repetição do nível, o modo `?debug` e a física do salto. Essas partes não mudaram desde então.

Os testes usaram um ficheiro temporário, que não faz parte do projeto. Por isso, não há testes automáticos para correr no repositório. Os sons foram confirmados como pedidos e sem erros, mas ninguém os ouviu ainda, e os ficheiros `.ogg` precisam de um Safari recente.

## Trabalho em falta

| Requisito do enunciado | O que falta |
| --- | --- |
| Cada nível com pelo menos 1 minuto | Um percurso sem erros demora cerca de 6 segundos. Falta alongar os níveis ou confirmar, com alguém a jogar pela primeira vez, quanto tempo demoram |
| Créditos completos | Confirmar a lista de professores |
| Assets não partilhados entre alunos | O enunciado considera plágio dois alunos usarem os mesmos assets, e os pacotes da Kenney são populares. Confirmar com o docente ou trocar por outros |
| Entrega | Publicar o `dist` num servidor e submeter o link no Moodle |

## Documentação

| Ficheiro | Conteúdo |
| --- | --- |
| [`docs/MAPAS.md`](docs/MAPAS.md) | Percurso de cada nível, sala a sala |
| [`docs/FICHAS.md`](docs/FICHAS.md) | Comparação do código com as fichas 1 a 5 |
| [`docs/REFERENCIAS.md`](docs/REFERENCIAS.md) | Bibliotecas, documentação consultada e assets |

## Autoria

- **Aluno:** Tiago Pereira, n.º 55019
- **Ano curricular:** 3.º ano
- **Curso:** Informática Web, Móvel e na Nuvem
- **Disciplina:** Desenvolvimento de Jogos Web e Móveis
- **Docente indicado no enunciado:** Nuno Carapito
- **Instituição:** Universidade da Beira Interior
