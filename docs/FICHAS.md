# Comparação com as fichas

Este ficheiro compara o código do jogo com o método ensinado nas fichas 1 a 5 da cadeira. Serve para mostrar o que segue as fichas, o que foi adaptado e porquê. Os PDF das fichas não fazem parte do repositório.

Comparação feita em 2026-11-05, sobre a fase 2. Atualizada em 2026-11-30, com as duas salas por nível e o elevador.

**Conclusão:** o jogo segue as fichas na estrutura, no ciclo de jogo, na física, no input, nos sprites, nos prefabs, no HUD e nas cenas. As diferenças têm uma razão de jogo, indicada em cada linha. As animações não vêm destas fichas, que só criam a pasta `src/Animation`, por isso foram feitas de raiz.

| Estado | Significado |
| --- | --- |
| Igual | Segue o método da ficha |
| Adaptado | Mesma técnica, alterada por uma razão indicada |
| Por fazer | Ainda não existe no jogo |
| Não usado | Decisão de desenho: não faz falta neste jogo |

## Ficha 1: JavaScript

| Tema | Estado | Onde |
| --- | --- | --- |
| Variáveis, ciclos, arrays e funções | Igual | Todo o código |
| Objetos | Igual | Opções passadas às `Regras` |
| Classes | Igual | `Player`, `Regras`, `ScoreManager` e outras |

## Ficha 2: Cena, prefabs e física

| Tema | Estado | Onde | Nota |
| --- | --- | --- | --- |
| Projeto Vite com `three`, `rapier2d-compat` e `lil-gui` | Igual | `package.json` | O `lil-gui` faltava e foi instalado |
| Pastas `Materials`, `Prefabs`, `Scenes` e `Scripts` | Igual | `src` | |
| Pastas `Animation` e `public/assets` | Igual | `src/Animation`, `public/assets/Sprites`, `public/assets/Sounds` | |
| Cada cena é uma página HTML | Igual | `scenes/*.html`, `src/Scenes` | A raiz `index.html` só redireciona para `scenes/index.html`. Cada sala de um nível é uma cena própria (`level1.html` e `level1b.html`, por exemplo) |
| Renderer e câmara ortográfica | Adaptado | `Scripts/Nivel.js` | O tamanho da câmara garante que o nível inteiro cabe no ecrã. A câmara sobe 0,7 para deixar em cima uma faixa livre para o HUD |
| `criarSprite` e `PIXEIS_POR_UNIDADE` | Igual | `Materials/sprite.js` | Acrescenta `criarBloco`, para imagens repetidas no chão e nos perigos |
| Prefabs de plataforma e de fundo | Adaptado | `Prefabs/plataforma.js`, `Prefabs/fundo.js` | A plataforma é uma imagem repetida à medida, em vez de 3 imagens. O fundo repete o mesmo azulejo, escurecido |
| Ordem por `z`: fundo, plataformas, personagens | Igual | Prefabs | |
| Hierarquia `World`, `Background` e `Ground` | Igual | `Scripts/Nivel.js`, `Prefabs/fundo.js` | |
| Impressão da hierarquia na consola | Igual | `Scripts/Nivel.js` | Só com `?debug` |
| `addRigidbody` | Adaptado | `Scripts/Physics.js` | Acrescenta o bloqueio da rotação, para a personagem não cair de lado |
| Corpo cinemático | Adaptado | `addKinematicBody`, em `Scripts/Physics.js` | As fichas só usam corpos dinâmicos e fixos. O elevador precisa de subir sem cair e de empurrar quem vai em cima, por isso a posição vem do código. As personagens continuam dinâmicas |
| `addBoxCollider`, com sensor | Adaptado | `Scripts/Physics.js` | Acrescenta cantos redondos, para não prender nas juntas do chão |
| Ciclo de jogo com passo fixo de 1/50 | Igual | `Scripts/Nivel.js` | Movido do nível para ser partilhado pelos dois |
| `PhysicsDebug` | Igual | `Scripts/PhysicsDebug.js` | Só com `?debug` |
| `intersectionPairsWith` nos sensores | Igual | `Scripts/Physics.js`, `Scripts/Regras.js` | |

## Ficha 3: Movimento, menu e build

| Tema | Estado | Onde | Nota |
| --- | --- | --- | --- |
| Script `Player`, com `start` e `update` | Igual | `Scripts/Player.js` | |
| `#playerRb`, `#horizontal`, `movementSpeed`, `#handleMovement` | Igual | `Scripts/Player.js` | Os nomes foram alinhados com a ficha |
| Ler o input no `update` e mover no `fixedUpdate` | Igual | `Scripts/Player.js` | |
| `Input.getAxis` | Adaptado | `Scripts/Input.js` | Um eixo por personagem, em vez de `Horizontal` |
| Painel Inspector | Igual | `Scripts/Nivel.js` | Só com `?debug` |
| `MainMenu` | Adaptado | `Scenes/menu.js` | O menu tem a prova de acesso antes do mapa, por isso os botões ficam ligados em `menu.js` e não numa classe `MainMenu` à parte |
| `SceneManager` e `menu.css` | Igual | `Scripts`, `Scenes` | |
| `newGame` coloca o score a 0 | Adaptado | `Scripts/ScoreManager.js` | Passa a ser no início de cada nível, para valer também em «Repetir a cadeira» |
| Botão e função de sair | Não usado | | O menu tem Jogar, Como jogar e Créditos |
| `vite.config.js` com a lista de cenas | Igual | `vite.config.js` | As 15 páginas estão na lista, com as três salas 2 |
| Desafio: página de créditos | Igual | `scenes/creditos.html` | Inclui também a fonte e a licença dos assets |
| Desafio: imagens no menu | Adaptado | `Scenes/menu.css`, `Scenes/menu.js` | O fundo é o azulejo do jogo. Jogar abre uma prova antes da sala |
| Desafio: letra externa | Não usado | | Fica a letra do sistema, para não haver mais um asset |

## Ficha 4: HUD e colecionáveis

| Tema | Estado | Onde | Nota |
| --- | --- | --- | --- |
| `ScoreManager` static, com `localStorage` | Igual | `Scripts/ScoreManager.js` | Conta fichas `classes`. Recomeça a cada tentativa |
| HUD em HTML por cima do canvas | Igual | `level1.html`, `level2.html`, `Scenes/hud.css` | |
| `registarCollider`, `handleCollisions`, `destroyObject` | Igual | `Scripts/Physics.js` | |
| `addCircleCollider` | Igual | `Scripts/Physics.js` | Usado nas fichas `classes` |
| Prefab da moeda e `CoinPickup` (aqui `FichaPickup`) | Adaptado | `Prefabs/ficha.js`, `Scripts/FichaPickup.js`, `Scripts/Sons.js` | A moeda é a ficha `classes`. O som passa por `Sons.js`, porque há vários no jogo |

## Ficha 5: Salto e câmara

| Tema | Estado | Onde | Nota |
| --- | --- | --- | --- |
| `Input.getButton` | Adaptado | `Scripts/Input.js` | Um botão de salto por personagem |
| `applyImpulse` e deteção da tecla acabada de premir | Igual | `Scripts/Player.js` | |
| Tag `platform` no prefab | Igual | `Prefabs/plataforma.js` | |
| Segundo salto | Não usado | | Deixaria atravessar o buraco `null` pelo ar |
| Chão com `onCollisionEnter` | Adaptado | `Scripts/Physics.js`, `estaApoiado` | Quem saísse da plataforma a andar continuava «no chão» e podia saltar no ar |
| `MainCamera` e `lateUpdate` | Não usado | | Os dois jogam no mesmo ecrã, por isso a câmara não segue ninguém |
| Desafio: fundo do ecrã e cena de derrota | Adaptado | `Prefabs/zona.js`, `scenes/derrota.html` | Os buracos têm uma zona `vazio` própria, porque o buraco de cima fica por cima do corredor de baixo |
| Desafio: três vidas | Não usado | | Morrer abre logo «Vais ter que programar mais» |

## O que não vem das fichas

Estas partes foram acrescentadas por necessidade do jogo.

| O quê | Onde | Porquê |
| --- | --- | --- |
| Herança nas regras | `Scripts/Regras*.js` | Evita repetir as regras comuns nos dois níveis |
| Partilha do arranque e do ciclo | `Scripts/Nivel.js` | Com seis salas, seriam cerca de 100 linhas repetidas em cada uma |
| Direção do contacto, com `contactPair` | `estaApoiado`, em `Physics.js` | Separa o chão de uma parede |
| Personagem sem atrito | `Prefabs/personagem.js` | Com atrito, ficava colada à parede ao empurrá-la no ar |
| Personagens que não colidem entre si | `ignorarOutrasPersonagens`, em `Physics.js` | Nenhum salta por cima do outro. Na zona final do Exame, podiam ficar trancados do lado errado |
| Ligar e desligar colliders | `definirAtivo`, em `Physics.js` | É a base de `null` e `new`: pontes, portão, degrau `s` e portas |
| Animação por estados | `Animation/AnimadorPersonagem.js` | O enunciado pede idle, run e jump, e estas fichas não mostram como fazer |
| Construção das salas | `Prefabs/construcao.js` | Andares, aberturas, muros, pontes, tampas de alçapão, batentes e buracos repetem-se nas seis salas, por isso ficam em funções |
| Corredores em ziguezague | `andar`, em `Prefabs/construcao.js` | Cada andar vai de uma ponta à outra, com a abertura alternada. Com as lajes do templo antigo, caía-se de laje em laje junto à mesma linha e cada nível durava 6 segundos |
| Arranque comum das salas | `Scenes/sala.js` | Fundo, paredes, personagens, portas, provas e alavancas são iguais nas seis salas |
| Menu de pausa | `Scripts/Pausa.js`, `Scripts/Nivel.js` | O enunciado aceita-o como parte do HUD. O HTML e o CSS seguem o método do menu e do HUD das fichas 3 e 4 |
| Pergunta no meio do nível | `Scripts/Desafio.js` | A segunda resposta errada abre a derrota |
| Mapa das salas | `scenes/mapa.html`, `Scenes/mapa.js` | Página nova no `vite.config.js`. Cada botão chama `SceneManager.loadScene` |
| Alavanca, `timeout` e caixa | `Scripts/Alavanca.js`, `Prefabs/caixa.js`, `Scripts/Regras.js` | A alavanca é um sensor. Com duração, volta a fechar o muro. A caixa é um corpo dinâmico, como as personagens, e um botão lê-a com o mesmo `intersectionPairsWith` |
| Elevador | `Scripts/Elevador.js`, `Scripts/RegrasElevador.js` | Anda entre paragens só enquanto alguém ou uma caixa segura o botão. Move-se no `fixedUpdate`, como o resto da física |
| Cronómetro `?tempo` | `Scripts/Nivel.js` | Prova o minuto do enunciado. Só soma o tempo em que o jogo corre |
| Porta a abrir | `Prefabs/porta.js`, `Scripts/Regras.js` | O collider continua a ser ligado em `fixedUpdate`. A subida das metades corre em `update`, porque é desenho |

## Erros corrigidos na sala base

A comparação encontrou estes problemas no código anterior à fase 2.

| Problema | Consequência | Correção |
| --- | --- | --- |
| O buraco era desenhado à frente da ponte | Com `p = new Ponte()`, a ponte existia mas não se via no buraco | A plataforma passa a `z = 1`, como na ficha 2, e o buraco fica atrás |
| Qualquer contacto com uma plataforma contava como chão | Dava para voltar a saltar encostado a uma parede | `estaApoiado` só aceita contactos que empurram para cima |
| A personagem colava às paredes | Empurrar uma parede no ar quase anulava a queda | Atrito 0, com a regra do mínimo |
| O score era gravado, mas nada o contava nem mostrava | Código sem efeito | O `ScoreManager` da ficha 4 conta as fichas e mostra-as no HUD |
| A vitória mostrava «Repetir a cadeira» | Esse botão é o da derrota | A vitória passa a ter «Voltar ao menu» |
| A derrota voltava sempre ao nível 1 | Com dois níveis, morrer no Exame recomeçava o jogo todo | O nível atual fica guardado no `localStorage` |

## Erro corrigido em 2026-11-30

| Problema | Consequência | Correção |
| --- | --- | --- |
| As imagens e os sons usavam `assets/…` relativo à página | Desde que as páginas passaram para `scenes/`, os níveis pediam `scenes/assets/…` e não arrancavam | `carregarTextura` e `Sons.js` acrescentam `../` num só sítio |
