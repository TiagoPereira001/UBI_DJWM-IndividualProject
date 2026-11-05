# tens que programar

Jogo 2D de plataformas para dois personagens, controlados pelo mesmo jogador no mesmo teclado. Projeto prático individual da unidade curricular de Desenvolvimento de Jogos Web e Móveis, na Universidade da Beira Interior, feito com Three.js e o motor de física Rapier.

O Java e a Matemática raramente passam. Desta vez têm de passar os dois.

> **Estado:** fase 2, uma versão curta mas completa do ciclo de jogo, com personagens animadas, fotografias reais da UBI e sons. Os dois níveis ocupam um ecrã cada e ainda não chegam a 1 minuto. A secção [Trabalho em falta](#trabalho-em-falta) tem a lista.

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

### Modo de depuração

Acrescentar `?debug` ao endereço de um nível, por exemplo `http://localhost:5173/level1.html?debug`. Aparecem as ferramentas das fichas: as caixas de colisão a verde, o painel Inspector para alterar a velocidade e o salto, e a hierarquia da cena na consola. Sem `?debug`, nada disto aparece.

## Como se joga

| Personagem | Onde está | Andar | Saltar | Morre em |
| --- | --- | --- | --- | --- |
| Java (vermelho) | Corredor de cima | A e D | W | Água |
| Matemática (verde) | Corredor de baixo | Setas | Seta para cima | Fogo |

Os dois têm de chegar à porta da sua cor. Quem cai num buraco `null` também morre. A tecla Esc abre o menu de pausa, com Continuar, Repetir a cadeira e Voltar ao menu.

### Nível 1: Aulas

Ensina o elemento de cada um, o salto e o botão premido.

1. Cada um salta o poço do elemento que o mata e apanha uma ficha `classes`.
2. A Matemática fica em cima de `submeterTPC()`, e o portão do Java abre.
3. O Java passa e apanha a terceira ficha.
4. Com as três fichas, as portas abrem.
5. Com os dois lá dentro, aparece «Aulas concluídas», e o botão segue para o Exame.

### Nível 2: Exame

Traduz em jogo uma ideia de Programação Orientada a Objetos: uma referência `null` não aponta para nada, por isso não dá para lhe pisar em cima.

1. A Matemática segura `p = new Ponte()`, e nasce a ponte do Java.
2. O Java atravessa e segura `q = new Ponte()`, e nasce a ponte da Matemática.
3. A Matemática atravessa. Ao chegar, o corredor do Java abre e ele pode descer.
4. Os dois em cima de `implements TrabalhoDeGrupo` fazem `exame = new Exame()`, e as portas nascem.

O salto chega para os poços de água e de fogo, mas não para os buracos `null`. Foi testado com saltos em vários momentos, até ao último em que a personagem ainda pisa a borda (ver [Verificação](#verificação)).

## Arquitetura

O projeto segue a estrutura das fichas da cadeira: cada cena é uma página HTML com o seu ficheiro JavaScript, e o comportamento está em scripts ligados aos objetos do jogo.

```text
├── index.html, comojogar.html, creditos.html    menu e páginas de apoio
├── level1.html, level2.html                     níveis
├── aulasconcluidas.html                         passagem entre os níveis
├── vitoria.html, derrota.html                   fim de jogo
├── vite.config.js                               lista de cenas da build
├── public/assets
│   ├── Sprites      fotografias, personagens, tiles e objetos
│   └── Sounds       efeitos sonoros
└── src
    ├── Animation    estados de animação: idle, run e jump
    ├── Materials    criam o aspeto: sprites, retângulos e texto
    ├── Prefabs      moldes: plataforma, zona, botão, porta, personagem, ficha, fundo
    ├── Scenes       uma cena por página, mais o CSS do menu e do HUD
    └── Scripts      comportamento e sistemas do jogo
```

### Scripts principais

| Ficheiro | Responsabilidade |
| --- | --- |
| `Nivel.js` | Renderer, câmara, cena, física e ciclo de jogo, comuns aos dois níveis |
| `Physics.js` | Ligação entre o Three.js e o Rapier: corpos, colliders, eventos e sincronização |
| `Input.js` | Leitura do teclado, com um eixo para cada personagem |
| `Player.js` | Movimento e salto de uma personagem |
| `Regras.js` | Regras comuns: quem morre em quê e quando o nível acaba |
| `RegrasAulas.js`, `RegrasExame.js` | Puzzle de cada nível, por herança de `Regras` |
| `ScoreManager.js`, `FichaPickup.js` | Contagem e recolha das fichas `classes` |
| `Pausa.js` | Menu de pausa: com ele aberto, o ciclo de jogo não avança |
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

Tudo o que se vê e se ouve vem de ficheiros já publicados na internet, sem nada gerado por IA: fotografias reais da UBI de 2007, em CC BY 2.5, e sprites e sons da Kenney, em CC0. O autor, a ligação e a licença de cada ficheiro estão em [`REFERENCIAS.md`](REFERENCIAS.md) e, de forma resumida, na página de créditos do jogo.

## Verificação

Os percursos foram testados em 2026-11-05, com a lógica real do jogo a correr no browser e teclas simuladas. Parte correu em tempo real e parte com frames avançados um a um, porque o desenho no ecrã pára com a janela minimizada. Depois de entrarem os assets, repetiram-se os dois percursos completos, a barreira, o portão, a morte nos elementos e o salto no buraco `p`. Os saltos em vários momentos e o portão a fechar no vão foram testados antes dos assets, mas a caixa de colisão e a física não mudaram.

| Teste | Resultado |
| --- | --- |
| Percurso completo das Aulas, até «Aulas concluídas» e ao Exame | Passa |
| Percurso completo do Exame, até «Programaste bem» | Passa |
| Java sem saltar o poço de água | Atravessa o fogo sem dano e morre na água |
| Matemática sem saltar o poço de fogo | Atravessa a água sem dano e morre no fogo |
| Java a saltar o buraco `p`, em 12 momentos diferentes | Morre nos 12 |
| Matemática a saltar o buraco `q`, em 6 momentos diferentes | Morre nos 6 |
| Java a saltar repetidamente encostado ao portão | Não sobe nem passa |
| Portão a fechar com o Java no vão | É empurrado para fora, sem morrer |
| Java a tentar descer antes de a Matemática chegar | A barreira trava-o |
| «Repetir a cadeira» depois de morrer no Exame | Recomeça o Exame |
| Esc durante o jogo | O jogo pára: 0 passos de física em 0,6 s, e a personagem fica no mesmo sítio |
| Esc ou Continuar, com o jogo em pausa | O jogo continua de onde estava |
| Repetir a cadeira e Voltar ao menu, na pausa | Recomeça o nível e abre o menu |
| Animação do Java | Parado usa `idle`, a andar alterna `walk1` e `walk2`, no ar usa `jump`, e vira-se para o lado do movimento |
| Imagens e sons do nível | Todos os pedidos respondidos pelo servidor, sem falhas |
| Modo `?debug` | Caixas de colisão, Inspector e hierarquia aparecem |
| Consola do browser | Sem erros nas páginas abertas no último teste |
| `npm run build` | Sem erros, com as 8 páginas |

Os testes usaram um ficheiro temporário, que não faz parte do projeto. Por isso, não há testes automáticos para correr no repositório. Os sons foram confirmados como pedidos e sem erros, mas ninguém os ouviu ainda, e os ficheiros `.ogg` precisam de um Safari recente.

## Trabalho em falta

| Requisito do enunciado | O que falta |
| --- | --- |
| Cada nível com pelo menos 1 minuto | Construir os percursos de `MAPAS.md` e tornar os níveis mais difíceis. Hoje, um percurso direto demora menos de 10 segundos |
| Créditos completos | Confirmar a lista de professores |
| Assets não partilhados entre alunos | O enunciado considera plágio dois alunos usarem os mesmos assets, e os pacotes da Kenney são populares. Confirmar com o docente ou trocar por outros |
| Entrega | Publicar o `dist` num servidor e submeter o link no Moodle |

## Documentação

| Ficheiro | Conteúdo |
| --- | --- |
| [`MAPAS.md`](MAPAS.md) | Percurso de cada nível, sala a sala |
| [`FICHAS.md`](FICHAS.md) | Comparação do código com as fichas 1 a 5 |
| [`REFERENCIAS.md`](REFERENCIAS.md) | Bibliotecas, documentação consultada e assets |

## Autoria

- **Aluno:** Tiago Pereira, n.º 55019
- **Ano curricular:** 3.º ano
- **Curso:** Informática Web, Móvel e na Nuvem
- **Disciplina:** Desenvolvimento de Jogos Web e Móveis
- **Docente indicado no enunciado:** Nuno Carapito
- **Instituição:** Universidade da Beira Interior
