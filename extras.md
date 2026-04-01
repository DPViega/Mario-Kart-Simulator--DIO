# 🚀 Extras e Desafios (Mario Kart JS)

## Extras que Implementamos

Além da base do desafio original, aprimoramos nossas habilidades no Node implementando mecanismos novos no `index.js`:
* **Interatividade de Terminal (`readline/promises`)**: Fomos além do código fechado, adicionando o módulo interno do Node para conversar com o usuário. Agora os próprios jogadores podem inserir textos em tempo real escolhendo os seus personagens do jogo na hora.
* **Percorrendo e filtrando Arrays (`Array.find`)**: Colocamos as constantes dos corredores todas dentro de uma lista `[]` e aplicamos `Array.find()` comparando textos independentemente de maiúsculas usando `toLowerCase()`.
* **Sorteios Dinâmicos em Batalha (Casco, Bomba e Turbo)**: Aplicamos a regra extra oficial do curso em que o Confronto inflige dano variável (-1 para Casco ou -2 para Bomba), com a chance adicional recuperar 1 ponto pelo prêmio *"Turbo (+1)"* para o vencedor. Isso foi feito aplicando múltiplas condições `Math.random()`.

---

## 🎯 Novos Desafios Para o Futuro

Se você quiser treinar ainda mais sua lógica com o JavaScript, aqui estão algumas missões que você mesmo pode tentar codar no seu projeto amanhã:

### 1. Item Misterioso (Caixa de Surpresa) 🍄
* Toda vez que a rodada for `"RETA"` ou `"CURVA"`, exiba um sorteio de caixa de item (faça o `Math.random()` gerar números de 1 a 10). 
* Se cair "1", o jogador que perder aquela rodada acha um **Cogumelo 🍄** no meio da pista e cancela a perda! A rodada então não dá pontuação para ninguém, mantendo o jogo acirrado.

### 2. Morte Súbita no Empate 💥
* Atualmente, se os jogadores terminam com a mesma pontuação, o jogo apenas imprime `"Empate! 🤝"`. 
* **Missão:** Altere seu `index.js` para checar: se deu empate no final da execução de `declareWinner()`, o código deve chamar uma nova função isolada `suddenDeath(player1, player2)`. 
* Essa nova função deve realizar mais **1 rodada obrigatória e fatal** apenas de `CONFRONTO` para forçar um resultado de desempate definitivo!

### 3. Habilidade Passiva (Classes de Personagens) 🛡️
* Adicione no objeto principal de todo personagem um atributo novo chamado `classe` (por exemplo: `"pesado"` para o Bowser, e `"leve"` para o Yoshi).
* Modifique seus blocos lógicos no Motor do Jogo (`playRaceEngine`). No bloco de `CONFRONTO`, se o vencedor tiver a classe `"pesado"`, ele sempre ataca com poder máximo, atirando *Bombas* (-2) e nunca Cascos. Por outro lado, personagens `"leves"` poderiam receber um bônus automático ganhando vantagem de esquiva ou pontos extras secretos em pistas  tipo `"CURVA"`.
