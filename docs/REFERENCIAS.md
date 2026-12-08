# Referências

O enunciado pede que as hiperligações das fontes consultadas e a fonte e licença de cada asset de terceiros sigam com o projeto. Este ficheiro reúne essa informação.

## Bibliotecas

Versões instaladas em 2026-11-05.

| Biblioteca | Versão | Licença | Uso | Ligação |
| --- | --- | --- | --- | --- |
| Three.js | 0.187.0 | MIT | Gráficos | <https://threejs.org/> |
| Rapier 2D (compat) | 0.21.0 | Apache-2.0 | Física | <https://rapier.rs/> |
| lil-gui | 0.21.0 | MIT | Painel Inspector, em modo de depuração | <https://lil-gui.georgealways.com/> |
| Vite | 8.3.6 | MIT | Servidor de desenvolvimento e build | <https://vite.dev/> |

## Documentação consultada

- Rapier, corpos rígidos: <https://rapier.rs/docs/user_guides/javascript/rigid_bodies>
- Rapier, colliders, atrito e grupos de colisão: <https://rapier.rs/docs/user_guides/javascript/colliders>
- Rapier, contactos e sensores: <https://rapier.rs/docs/user_guides/javascript/advanced_collision_detection_js>
- Three.js: <https://threejs.org/docs/>
- Vite: <https://vite.dev/guide/>

## Assets

Todos os assets vêm de ficheiros já publicados na internet. Nenhum foi gerado por IA. As fotografias foram tiradas em 2007 e os ficheiros dos pacotes têm datas entre 2013 e 2020, anteriores à divulgação de ferramentas de IA generativa de imagem e de som. Quem verificar pode confirmar as datas nas páginas das fotografias e dentro dos ZIP de cada pacote.

### Fotografias da UBI

Autor: Crazy_Murdoc, no Wikimedia Commons. Licença: [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/). Os ficheiros continuam em `public/assets/Sprites/Backgrounds`, mas desde 2026-11-19 já não entram no jogo. O fundo passou a ser o azulejo `Tiles/metalCenter.png`.

| Ficheiro | Fonte |
| --- | --- |
| `UBI_Polo_Principal_02.jpg` | <https://commons.wikimedia.org/wiki/File:UBI_-_Polo_Principal_02.jpg> |
| `UBI_Biblioteca_principal.jpg` | <https://commons.wikimedia.org/wiki/File:UBI_-_Biblioteca_principal.jpg> |
| `UBI_Polo_Principal_03.jpg` | <https://commons.wikimedia.org/wiki/File:UBI_-_Polo_Principal_03.jpg> |
| `UBI_Polo_Engenharias_01.jpg` | <https://commons.wikimedia.org/wiki/File:UBI_-_Polo_Engenharias_01.jpg> |
| `UBI_Rua_principal_e_museu.jpg` | <https://commons.wikimedia.org/wiki/File:UBI_-_Rua_principal_e_museu.jpg> |
| `UBI_Polo_I.jpg` | <https://commons.wikimedia.org/wiki/File:UBI_-_Polo_I.jpg> |

### Sprites

Autor: Kenney Vleugels ([kenney.nl](https://kenney.nl)). Licença: [CC0](https://creativecommons.org/publicdomain/zero/1.0/), confirmada no `License.txt` de cada pacote.

| Pacote | Fonte | Ficheiros usados, em `public/assets/Sprites` | Alteração |
| --- | --- | --- | --- |
| Platformer Characters | <https://kenney.nl/assets/platformer-characters> | `Player/Java/*.png`, a partir das poses de `Player`: `idle`, `walk1`, `walk2` e `jump` | Camisola verde mudada para vermelho |
| Platformer Characters | <https://kenney.nl/assets/platformer-characters> | `Player/Matematica/*.png`, a partir das poses de `Female`: `idle`, `walk1`, `walk2` e `jump` | Camisola azul mudada para verde |
| Platformer Art Deluxe, Base pack | <https://kenney.nl/assets/platformer-art-deluxe> | `Tiles/liquidLavaTop_mid.png` (fogo), `Tiles/liquidWaterTop_mid.png`, `Tiles/door_closedMid.png`, `Tiles/door_closedTop.png`, `Tiles/door_openMid.png`, `Tiles/door_openTop.png`, `Objects/coinGold.png` (ficha `classes`), `Objects/buttonYellow.png`, `Objects/buttonYellow_pressed.png` | Nenhuma |
| Platformer Art Deluxe, Request pack | <https://kenney.nl/assets/platformer-art-deluxe> | `Tiles/metalCenter.png` (chão e paredes), `Tiles/beamNarrow.png` (pontes), `Tiles/laserYellowVertical.png` (portão) | Nenhuma |

A recoloração só muda a cor dos píxeis das camisolas, por um script simples. Não há frames desenhados de novo.

### Ícones

Autor: Delapouite, no [game-icons.net](https://game-icons.net). Licença: [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). São desenhos SVG publicados em 2019 (chávena) e 2021 (calculadora), anteriores à divulgação de ferramentas de IA generativa de imagem. No jogo, a cor vermelha ou verde é aplicada por código. Os ficheiros não foram redesenhados.

| Ficheiro em `public/assets/Sprites/Icons` | Onde é usado | Fonte |
| --- | --- | --- |
| `java.png` | Por cima do Java, na porta dele, no HUD e como ícone do separador do browser. É uma chávena, não o logo da Oracle | <https://game-icons.net/1x1/delapouite/coffee-cup.html> |
| `matematica.png` | Por cima da Matemática, na porta dela e no HUD | <https://game-icons.net/1x1/delapouite/calculator.html> |

### Sons

Autor: Kenney Vleugels ([kenney.nl](https://kenney.nl)). Licença: [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Sem alterações.

| Ficheiro em `public/assets/Sounds` | Onde é usado | Pacote |
| --- | --- | --- |
| `phaseJump1.ogg` | Salto | [Digital Audio](https://kenney.nl/assets/digital-audio) |
| `threeTone1.ogg` | «Aulas concluídas» e vitória | [Digital Audio](https://kenney.nl/assets/digital-audio) |
| `confirmation_001.ogg` | Apanhar uma ficha `classes` | [Interface Sounds](https://kenney.nl/assets/interface-sounds) |
| `switch_002.ogg` | Premir um botão | [Interface Sounds](https://kenney.nl/assets/interface-sounds) |
| `open_001.ogg` | Abrir as portas | [Interface Sounds](https://kenney.nl/assets/interface-sounds) |
| `error_004.ogg` | Morrer | [Interface Sounds](https://kenney.nl/assets/interface-sounds) |

### Fontes

Licença: [SIL Open Font License 1.1](https://openfontlicense.org/). Ambas publicadas originalmente antes de ferramentas de IA generativa (2018–2020) e servidas localmente em `public/assets/Fonts` (apenas os ficheiros `.woff2` usados).

| Fonte | Autor | Ficheiros em `public/assets/Fonts` | Fonte |
| --- | --- | --- | --- |
| Space Grotesk | Florian Karsten | `SpaceGrotesk-Regular.woff2`, `SpaceGrotesk-Medium.woff2`, `SpaceGrotesk-Bold.woff2` | <https://github.com/floriankarsten/space-grotesk> |
| JetBrains Mono | JetBrains | `JetBrainsMono-Regular.woff2`, `JetBrainsMono-SemiBold.woff2` | <https://www.jetbrains.com/lp/mono/> |

### Formas do código

Os buracos `null` e o bloco por baixo do chão são retângulos de cor. O HUD e os menus usam as fontes locais acima (`Space Grotesk` e `JetBrains Mono`). Os níveis já não desenham nomes por cima dos objetos.
