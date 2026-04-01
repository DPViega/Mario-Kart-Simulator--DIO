# Desafio: Criando um Simulador de Corridas do Mario Kart com Node.js

## 🏁 Objetivo
Desenvolva um simulador de corridas inspirado em Mario Kart utilizando Node.js, onde toda a lógica do jogo será executada no terminal. O jogador controlará um personagem e participará de corridas, podendo usar itens clássicos do universo Mario Kart. A movimentação e interação ocorrerão por meio de entradas no console, com o simulador calculando os resultados da corrida, uso de itens e posicionamento dos competidores. O foco do projeto está no desenvolvimento da lógica de jogo no backend, com a execução e simulação acontecendo no ambiente do terminal.

## 🕹️ Personagens e Seus Atributos
Cada personagem possui os seguintes atributos:

| Personagem | Velocidade | Manobrabilidade | Poder |
| :--- | :---: | :---: | :---: |
| **Mario** | 4 | 3 | 3 |
| **Peach** | 3 | 4 | 2 |
| **Yoshi** | 2 | 4 | 3 |
| **Bowser** | 5 | 2 | 5 |
| **Luigi** | 3 | 4 | 4 |
| **Donkey Kong** | 2 | 2 | 5 |

## 📜 Regras do Jogo

- O Computador deve receber dois personagens para disputar a corrida em um objeto cada.

### Pistas:
- Os personagens irão correr em uma pista aleatória de **5 rodadas**.
- A cada rodada, será sorteado um bloco da pista que pode ser uma **RETA**, **CURVA** ou **CONFRONTO**.
  - Caso o bloco da pista seja uma **RETA**, o jogador deve jogar um dado de 6 lados e somar o atributo **VELOCIDADE**, quem vencer ganha um ponto.
  - Caso o bloco da pista seja uma **CURVA**, o jogador deve jogar um dado de 6 lados e somar o atributo **MANOBRABILIDADE**, quem vencer ganha um ponto.
  - Caso o bloco da pista seja um **CONFRONTO**, o jogador deve jogar um dado de 6 lados e somar o atributo **PODER**, quem **perder**, perde um ponto.
  - Nenhum jogador pode ter pontuação negativa (valores abaixo de 0).

### Condição de vitória:
- Ao final, vence quem acumulou mais pontos.
