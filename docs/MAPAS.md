# Mapas em papel

A proposta longa, em papel, ficou como referência. O jogo tem duas salas por nível, descritas [mais abaixo](#versão-construída-duas-salas-por-nível), com ideias tiradas desta proposta: os corredores do Laboratório e das Teóricas, `submeterTPC()`, `e = new Elevador()` e `implements TrabalhoDeGrupo`.

Este ficheiro descreve o percurso de cada nível. Os passos numerados mandam. O desenho de lado ajuda a ler.

## Proposta antiga em papel

Daqui até à secção «Versão construída» está a proposta antiga, com mais salas. Não descreve o jogo atual: por exemplo, no jogo não se volta atrás.

### Como se lê

Cada sala ocupa um ecrã. A saída para a sala seguinte só abre quando o Java e a Matemática estão os dois na zona de saída. Dá para voltar atrás e recuperar uma ficha.

Legenda do chão:

| Símbolo | Significado |
| --- | --- |
| `#` | Pedra seca. Os dois pisam. |
| `^` | Fogo. Piso para o Java. Mata a Matemática. |
| `~` | Água. Piso para a Matemática. Mata o Java. |
| `J` / `M` | Onde cada um começa |
| `>` | Saída para a sala seguinte |

Salto normal: atravessa dois tiles de buraco. Cair para baixo do ecrã mata os dois, seja qual for o elemento. Cada porta só deixa entrar a sua personagem.

O fundo construído é o azulejo das plataformas, escurecido. As fotografias previstas abaixo eram da proposta longa e já não entram no jogo. A lista está em `docs/REFERENCIAS.md`.

Um percurso cuidadoso fica acima de 1 minuto. A primeira tentativa fica mais longa.

## Nível 1 — Aulas

Quatro salas. Cerca de 80 segundos num percurso seguro. Ensina o salto, o elemento de cada um, o botão premido e as três fichas. Não há buracos `null`. Isso aparece no Exame.

Entre este nível e o Exame aparece a frase «Aulas concluídas». Não é o ecrã de vitória. A vitória «Programaste bem» só existe no fim do último nível, hoje o Recurso.

### Sala 1 — Entrada do Polo

Fundo previsto: fachada do Polo. Cerca de 15 segundos. Dois corredores separados por uma parede. Cada um salta o seu perigo.

```
Java
J . . . . . . . . . . . >
# # # # # ~ ~ # # # # #

Matemática
M . . . . . . . . . . . >
# # # # # ^ ^ # # # # #
```

1. O Java salta a água.
2. A Matemática salta o fogo.
3. Os dois chegam à direita e entram na sala 2.

### Sala 2 — Laboratório e teóricas

Fundo previsto: biblioteca, vista como o corredor das teóricas. Cerca de 25 segundos. A parede do meio continua. Aqui estão duas das três fichas.

```
Laboratório, em cima
J . . . ^ ^ ^ . . . ~ ~ . . [class Main] >
# # # # # # # # # # # # # # # # # # # # #

Teóricas, em baixo
M . . . ~ ~ ~ . . . ^ ^ . . [class Aluno] >
# # # # # # # # # # # # # # # # # # # # #
```

1. O Java caminha no fogo do laboratório, salta a água e apanha `class Main`.
2. A Matemática caminha na água das teóricas, salta o fogo e apanha `class Aluno`.
3. A Matemática não chega à ficha de cima, porque o caminho é fogo. O Java não chega à de baixo, porque o caminho é água.
4. Os dois seguem para a sala 3.

### Sala 3 — submeterTPC()

Fundo previsto: rua do Polo, com o museu ao fundo. Cerca de 25 segundos. A terceira ficha está atrás de um portão. O portão só está aberto enquanto a Matemática permanece em cima do botão.

```
Laboratório, em cima
J . . [portão] . ^ ^ ^ . [class Exame] [pedra] >
# # # # # # # # # # # # # # # # # # # # # # #

Teóricas, em baixo
M . . ~ ~ ~ . [submeterTPC()] . . . . . . . >
# # # # # # # # # # # # # # # # # # # # # # #
```

1. A Matemática atravessa a água e fica em cima de `submeterTPC()`. O Java não consegue chegar a esse botão.
2. O portão de cima abre.
3. O Java passa, caminha no fogo, apanha `class Exame` e fica na pedra seca à direita do portão.
4. A Matemática sai do botão. O portão fecha atrás do Java. Se ele ainda estiver no vão, volta para trás sem morrer.
5. A Matemática segue pela pedra da direita. Os dois entram na sala 4.

### Sala 4 — Portas da sala

Fundo previsto: entrada da biblioteca. Cerca de 15 segundos. O contador no HUD lê as fichas apanhadas. Com menos de três, as portas ficam fechadas e dá para voltar às salas anteriores.

```
        classes 3/3

Java salta a água até à porta dele
. . ~ ~ . [PORTA JAVA]

Matemática salta o fogo até à porta dela
. . ^ ^ . [PORTA MATEMÁTICA]

# # # # # # # # # # # # # # # # # # # #
```

1. Com as três fichas, as duas portas abrem.
2. O Java entra na porta vermelha. A Matemática entra na porta verde.
3. Quando os dois estão dentro, as Aulas acabam.

## Nível 2 — Exame

Três salas. Cerca de 85 segundos num percurso seguro. A água e o fogo ficam onde estão. O puzzle novo é de Programação Orientada a Objetos: um buraco `null` não tem chão. O chão só existe enquanto o outro segura o `new`. Quem larga cedo deixa o companheiro cair.

Regra nova, dita também no «Como jogar» antes deste nível:

- Um buraco `null` está vazio. Cair nele mata os dois.
- Segurar `new` instancia a ponte ou o elevador. Largar volta a pôr `null`.
- A água continua a matar só o Java. O fogo continua a matar só a Matemática. Nenhum dos dois muda de sítio.

### Sala 1 — Ponte p = null

Fundo previsto: fachada do Polo. Cerca de 30 segundos. Dois corredores. Cada um tem o seu elemento e, a seguir, um buraco vazio.

```
Java
J . . ^ ^ . . [null p] . . [q = new Ponte()] >
# # # # # # #            # # # # # # # # # # #

Matemática
M . . ~ ~ . [p = new Ponte()] . . [null q] . >
# # # # # # # # # # # # # #            # # # #
```

1. A Matemática caminha na água e segura `p = new Ponte()`. O Java não chega a esse botão.
2. O buraco `p` do Java ganha uma ponte de pedra. Ele atravessa o fogo, passa a ponte e segura `q = new Ponte()`.
3. A Matemática larga o `p` e atravessa o buraco `q`, agora com ponte.
4. Se algum larga antes do outro estar na pedra do outro lado, a ponte desaparece e quem lá estiver cai.
5. Os dois seguem para a sala 2.

### Sala 2 — e = new Elevador()

Fundo previsto: corpo do edifício do Polo. Cerca de 30 segundos. O Java chega por baixo. A Matemática chega por cima. O elevador não existe no início: `e = null`.

```
Cima
M . . . . [e = new Elevador()] . . . [pedra] >
# # # # # # # # # # # # # # # # # # # # # #

Poço
        enquanto ela segura new, nasce uma plataforma seca
        no fundo e sobe até à pedra
        ao largar, a plataforma volta a null
        o poço vazio mata quem cair

Baixo
J . . ^ ^ ^ . . [espera no fundo]
# # # # # # # # # # # # # #
```

1. O Java caminha no fogo e espera no fundo do poço.
2. A Matemática segura `e = new Elevador()`. A plataforma nasce debaixo dele e sobe.
3. O Java passa para a pedra seca ao lado dela.
4. Ela larga. A plataforma desaparece. Os dois entram na sala 3.

### Sala 3 — implements TrabalhoDeGrupo

Fundo previsto: biblioteca, como sala de exame. Cerca de 25 segundos. As portas ainda não existem: `exame = null`.

```
Matemática
M . . ~ ~ ~ . . \
# # # # # # # # #

                 [implements TrabalhoDeGrupo]
                 os dois em cima: exame = new Exame()

Java
J . . ^ ^ ^ . . /
# # # # # # # # #
```

Quando `exame = new Exame()`, aparecem duas portas de pedra, sem troca de água nem de fogo:

```
[PORTA JAVA]          [PORTA MATEMÁTICA]
```

1. O Java chega pelo fogo. A Matemática chega pela água.
2. Os dois ficam em cima do botão. As portas nascem.
3. Cada um entra na sua porta. A porta do outro não o aceita.
4. Com os dois dentro, o jogo mostra «Programaste bem».

## Morte, pausa e HUD

- Morrer abre o ecrã «Vais ter que programar mais», com «Não te preocupes que a universidade não fecha» por baixo. «Repetir a cadeira» recomeça a sala atual, não o jogo todo.
- Esc pausa. O menu de pausa tem Continuar, Repetir a cadeira, Mapa e Voltar ao menu.
- No HUD das Aulas: nome do nível e fichas `0/3`, `1/3`, `2/3`, `3/3`.
- O HUD já não escreve `null`. O nome do nível e, nas Aulas, as fichas ficam em pastilhas escuras.
- Nos dois: marca pequena do Java e da Matemática. A marca apaga-se se essa personagem morrer, no instante antes do ecrã de derrota.

## Versão construída: duas salas por nível

O que está no jogo desde 2026-11-30. Cada nível tem duas salas, e cada sala é uma página (`level1.html` e `level1b.html`, por exemplo). Morrer na sala 2 repete só a sala 2.

Cada sala tem dois corredores, um por metade do ecrã, separados pela parede do meio:

- **Laboratório**, à esquerda, para o Java.
- **Teóricas**, à direita, para a Matemática.

Cada corredor tem quatro andares, a 2,3 uns dos outros. Cada andar é uma laje de ponta a ponta, com uma abertura de 1,5 numa das pontas, alternada de andar para andar. Para descer, atravessa-se o andar inteiro. Por baixo há a sala de baixo, partilhada, onde estão as portas.

Peças usadas:

| Peça | O que faz |
| --- | --- |
| Alçapão | A abertura está tapada. A alavanca fica na ponta de lá: ir, puxar, voltar e cair |
| Alavanca | Abre um muro ou uma tampa. Às vezes está no corredor do outro, e os dois avançam à vez |
| `timeout` | Alavanca que abre o muro só durante 6 segundos. Para a puxar outra vez, é preciso sair dela |
| Caixa | Empurra-se. Em cima de um botão, segura-o. Um batente baixo impede-a de passar do botão. No Exame 2 e no Recurso 2 há outro junto ao poço, para a caixa não cair no elevador. As personagens saltam o batente; a caixa não |
| `e = new Elevador()` | Plataforma no poço da direita. Anda entre a sala de baixo, o andar 1 e o topo, com uma espera em cada paragem, enquanto alguém ou uma caixa segura um botão `e`. Largado, volta a `null`. O fundo do poço não tem chão |

Os tempos abaixo são os de um bot que conhece o caminho e move uma personagem de cada vez, medidos com `?tempo`. Não contam o tempo das perguntas nem da pausa.

### Aulas (34,0 + 32,4 = 66,4 s)

**Sala 1: fichas.** Ensina o salto, o elemento de cada um, as placas, as alavancas e os alçapões.

1. Cada um responde à sua placa no andar 0. A certa apaga o muro.
2. No andar 1, cada um vai à alavanca da parede de fora, que abre o seu alçapão. No caminho apanha uma ficha: `class Main` no Laboratório, `class Aluno` nas Teóricas. A alavanca do meio das Teóricas abre o muro do andar 2 do Java.
3. No andar 3 do Java há outro alçapão, e a alavanca do meio abre o muro do andar 2 da Matemática.
4. Na sala de baixo está `class Exame`. Com 3/3, as portas abrem: a do Java à direita, a da Matemática à esquerda.

**Sala 2: `submeterTPC()`.**

1. Os andares 1 e 2 de cada um são alçapões, com a alavanca na parede de fora. No andar 2, a segunda alavanca abre o muro do último andar do outro.
2. Na sala de baixo, a porta do Java está atrás de um portão. A Matemática empurra a caixa até ao batente, em cima de `submeterTPC()`. O portão abre e fica aberto.
3. Com os dois nas portas, aparece «Aulas concluídas».

### Exame (26,6 + 42,9 = 69,5 s)

**Sala 1: `p` e `q`.**

1. O Java passa o seu alçapão do andar 1. No caminho, puxa a alavanca que abre o muro da Matemática até ao botão `p`.
2. A Matemática segura `p = new Ponte()`. O Java atravessa o buraco `null` do andar 2.
3. O Java segura `q = new Ponte()` no andar 3. A Matemática atravessa o buraco `q` do andar 3 dela.
4. Com os dois na sala de baixo, nasce o exame e as portas abrem.

**Sala 2: `e = new Elevador()` e `implements TrabalhoDeGrupo`.**

1. O Java desce o Laboratório até à sala de baixo. No andar 1, abre o alçapão da Matemática, que está no topo.
2. A Matemática segura `e` no andar 1. O elevador sobe o Java até ao topo.
3. No topo, o Java abre o muro que separa a Matemática da caixa. Ela empurra a caixa para o segundo botão `e`: o elevador continua vivo e ela sobe do andar 1.
4. Os dois em cima do botão do topo criam as portas. Aparece «Ainda vais a recurso».

### Recurso (26,7 + 72,9 = 99,6 s)

**Sala 1: `r` e `s`.**

1. A Matemática chega primeiro ao muro do andar 2. A alavanca `timeout` do Java abre-o durante 6 segundos.
2. A Matemática segura `r = new Ponte()`. O Java atravessa, vai à alavanca do seu alçapão e volta pela mesma ponte.
3. O Java segura `s = new Escada()`. A Matemática atravessa o degrau `s`.
4. Com os dois na sala de baixo, as portas abrem.

**Sala 2: `timeout`, duas caixas e o elevador.**

1. O Java desce até ao último muro do Laboratório e espera.
2. A Matemática empurra a primeira caixa para o botão `e`: o elevador fica vivo. A caminho do poço, puxa a alavanca `timeout`, que abre o muro do Java durante 6 segundos.
3. Na sala de baixo, o Java empurra a segunda caixa para o botão `t`. O portão do caminho até ao poço abre.
4. Os dois sobem no elevador. Em cima do botão do topo, as portas abrem. Aparece «Programaste bem».

## O que este mapa ainda propõe, sem estar construído

- Os fundos com fotografias da UBI, sala a sala. O jogo usa o azulejo das plataformas.
- O texto antigo das Aulas em quatro salas e do Exame em três. O jogo tem duas salas por nível.
