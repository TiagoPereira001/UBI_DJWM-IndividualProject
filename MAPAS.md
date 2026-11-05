# Mapas em papel

Proposta para aprovação. Ainda não é decisão fechada. A sala base já joga uma fatia desta mecânica. Estas salas ainda não estão construídas.

Este ficheiro descreve o percurso de cada nível. Os passos numerados mandam. O desenho de lado ajuda a ler.

## Como se lê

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

O fundo de cada sala é uma fotografia real da UBI. As plataformas são geometria simples, para o chão e o perigo se lerem bem. As fotos ainda não estão escolhidas uma a uma.

Um percurso cuidadoso fica acima de 1 minuto. A primeira tentativa fica mais longa.

## Nível 1 — Aulas

Quatro salas. Cerca de 80 segundos num percurso seguro. Ensina o salto, o elemento de cada um, o botão premido e as três fichas. Não há buracos `null`. Isso aparece no Exame.

Entre este nível e o Exame aparece a frase «Aulas concluídas». Não é o ecrã de vitória. A vitória «Programaste bem» só existe no fim do Exame.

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
. . ^ ^ . [PORTA FREQUÊNCIA]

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
[PORTA JAVA]          [PORTA FREQUÊNCIA]
```

1. O Java chega pelo fogo. A Matemática chega pela água.
2. Os dois ficam em cima do botão. As portas nascem.
3. Cada um entra na sua porta. A porta do outro não o aceita.
4. Com os dois dentro, o jogo mostra «Programaste bem».

## Morte, pausa e HUD

- Morrer abre o ecrã «Vais ter que programar mais». «Repetir a cadeira» recomeça o nível atual, não o jogo todo.
- Esc pausa. O menu de pausa tem Continuar, Repetir a cadeira e Voltar ao menu.
- No HUD das Aulas: nome do nível e fichas `0/3`, `1/3`, `2/3`, `3/3`.
- No HUD do Exame: nome do nível e as referências `p`, `q`, `e` e `exame`, cada uma como `null` ou `new`.
- Nos dois: marca pequena do Java e da Matemática. A marca apaga-se se essa personagem morrer, no instante antes do ecrã de derrota.

## O que este mapa acrescenta, à espera de sim ou não

- A frase entre níveis: «Aulas concluídas».
- Os buracos `null` e os botões `new` no lugar da troca entre chuva e aquecimento.
- O menu de pausa com Continuar, Repetir a cadeira e Voltar ao menu.
- Quatro salas nas Aulas e três no Exame, com os fundos indicados acima.
