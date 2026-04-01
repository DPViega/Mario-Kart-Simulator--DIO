# 📚 Aprendizados - Projeto Node.js: Mario Kart

Este documento serve como um resumo de todos os conceitos de JavaScript e Node.js aplicados durante o desenvolvimento do simulador de corridas do Mario Kart. 

## 📝 Fundamentos Aplicados

### 1. Objetos (Objects)
Aprendemos a mapear entidades do mundo real em estruturas de dados. Criamos nossos corredores agrupando propriedades como `nome`, `velocidade`, `poder` e `pontos` dentro de chaves `{}`.
```javascript
const player1 = {
    nome: "Mario",
    velocidade: 4,
    manobrabilidade: 3,
    poder: 3,
    pontos: 0
}
```

### 2. Funções Assíncronas (Async / Await)
Vimos como o Node.js lida com operações no tempo. Usamos as palavras-chave `async` nas funções (como `rollDice` e `getRandomBlock`) e usamos o `await` para avisar ao programa para *"esperar o resultado disso antes de prosseguir"*.

### 3. Funções Nativas de Matemática
Utilizamos muito a biblioteca `Math` nativa do JS:
- `Math.random()`: para gerar um número aleatório (sortear pistas ou lançar o dado).
- `Math.floor()`: para arredondar números quebrando as casas decimais, o que garantiu dados corretos de 1 a 6.

### 4. Função Auto Invocável (IIFE - Main)
Aprendemos o padrão da indústria para iniciar uma aplicação. Envolvemos nossa função `main()` em parênteses e já a executamos de cara.
```javascript
(async function main() {
   // A mágica começa aqui!
})();
```

### 5. Template Strings
Demos adeus à concatenação chata (`"string1" + variavel + "string2"`). Usando crases (**`**), criamos blocos de texto dinâmicos, inserindo variáveis diretamente com o `${}`.
```javascript
console.log(`🏁🚨 Corrida entre ${player1.nome} e ${player2.nome} começou! 🏁🚨`);
```

### 6. Laços de Repetição (`For`)
Repetimos as rodadas automaticamente usando a estrutura de lógica de `for`, definindo a contagem regressiva de 1 até rodada 5.

### 7. Estruturas Condicionais e Testes Lógicos 
- **`switch / case`**: Excelente para sortear a Reta, Curva ou Confronto testando blocos específicos sem criar uma montanha de `if`s. (Lembrando sempre de colocar o `default` como vimos).
- **`if / else if / else`**: A espinha dorsal das regras do jogo (para verificar vencedores com checagens de combinações e validações do estilo `"&& player.pontos > 0"`).

### 8. Escopo de Variáveis
Aprender a diferença de colocar um `let` "aberto" antes de um `if` para poder puxá-lo lá embaixo depois. Se isolássemos variáveis usando `let` somente dentro de chaves (como o `totalTestSkill`), elas "nasceriam e morreriam" lá dentro!

### 9. Encapsulamento (Log Roll)
Ao invés de repetir o texto comprido do `console.log` rolando dados centenas de vezes na Reta, na Curva e no Confronto, criamos a função isolada `logRollResult()`. Reutilizar a mesma função onde precisarmos é o princípio básico de Clean Code.

### 10. Expressões e Ifs Ternários
Exploramos a abreviação do if: `(condição ? verdadeiro : falso)`. Descobrimos na prática que ele é incrível para atribuir pequenos valores, mas que para ações múltiplas, o `if/else` tradicional ganha muito em legibilidade.

---

> **Veja também**: Para extras, lógicas customizadas e desafios para o futuro, leia o arquivo [extras.md](./extras.md)!
