//para rodar, abra o terminal (Ctrl + Shift + ') e digite node src/index.js)
//ou node --watch src/index.js - para rodar e ficar observando mudanças no arquivo

const readline = require("readline/promises");

async function askQuestion () {

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    console.log("-----------------------------------------")
    console.log("Personagens disponíveis: Mario, Luigi, Peach, Yoshi, Bowser, Donkey Kong");

    const name1 = await rl.question("Escolha o personagem do jogador 1: ");
    const name2 = await rl.question("Escolha o personagem do jogador 2: ");

    rl.close();

    // Uma lista com os objetos que você criou lá embaixo
    const caracteres = [caracter1, caracter2, caracter3, caracter4, caracter5, caracter6];

    // Aqui o código encontra (find) o objeto que tenha o nome igual ao digitado!
    let player1 = caracteres.find(c => c.nome.toLowerCase() === name1.toLowerCase());
    let player2 = caracteres.find(c => c.nome.toLowerCase() === name2.toLowerCase());

    // Caso o usuário digite um nome que não existe, setamos um como padrão!
    if (!player1) player1 = caracter1; // Padrão será Mario
    if (!player2) player2 = caracter2; // Padrão será Luigi

    // O return envia esses DOIS objetos de volta para a função main()
    return { player1, player2 };

}

const caracter1 = {
    nome: "Mario",
    velocidade: 4,
    manobrabilidade: 3,
    poder: 3,
    pontos: 0
}

const caracter2 = {
    nome: "Luigi",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 1,
    pontos: 0
}

const caracter3 = {
    nome: "Peach",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 2,
    pontos: 0
}

const caracter4 = {
    nome: "Yoshi",
    velocidade: 2,
    manobrabilidade: 4,
    poder: 3,
    pontos: 0
}

const caracter5 = {
    nome: "Bowser",
    velocidade: 5,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0
}

const caracter6 = {
    nome: "Donkey Kong",
    velocidade: 2,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0
}

async function rollDice() {

    console.log("Rolando os dados...");
    return Math.floor(Math.random() * 6) + 1;

}

async function getRandomBlock() {

    let random = Math.random()
    let result

    switch (true) {
        case random < 0.33:
            result = "RETA"
            break;
        case random < 0.66:
            result = "CURVA"
            break;
        default:
            result = "CONFRONTO"
            break;
    }
    return result
}
async function logRollResult(characterName, block, diceResult, attribute) {

    console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} 
        = ${diceResult + attribute
        }`)

}

async function playRaceEngine(player1, player2) {

    for (let round = 1; round <= 5; round++) {
        console.log(`🏁 Rodada ${round}`)

        //sortear bloco 
        let block = await getRandomBlock()
        console.log(`Bloco: ${block}`)
        //rolar dados
        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        //teste de habilidade
        let totalTestSkill1 = 0;
        let totalTestSkill2 = 0;

        if (block === "RETA") {
            totalTestSkill1 = player1.velocidade + diceResult1;
            totalTestSkill2 = player2.velocidade + diceResult2;

            await logRollResult(player1.nome, "velocidade", diceResult1, player1.velocidade);

            await logRollResult(player2.nome, "velocidade", diceResult2, player2.velocidade);

        }

        if (block === "CURVA") {
            totalTestSkill1 = player1.manobrabilidade + diceResult1;
            totalTestSkill2 = player2.manobrabilidade + diceResult2;

            await logRollResult(player1.nome, "manobrabilidade", diceResult1, player1.manobrabilidade);

            await logRollResult(player2.nome, "manobrabilidade", diceResult2, player2.manobrabilidade);

        }

        if (block === "CONFRONTO") {
            let powerResult1 = diceResult1 + player1.poder;
            let powerResult2 = diceResult2 + player2.poder;

            console.log(`${player1.nome} confrontou ${player2.nome}!🥊`)

            await logRollResult(player1.nome, "poder", diceResult1, player1.poder);

            await logRollResult(player2.nome, "poder", diceResult2, player2.poder);


            if (powerResult1 > powerResult2) {
                console.log(`🥊 ${player1.nome} venceu o confronto!`);
                
                let item = Math.random() > 0.5 ? "Casco" : "Bomba";
                let damage = item === "Bomba" ? 2 : 1;
                console.log(`💥 ${player1.nome} jogou um(a) ${item} em ${player2.nome}!`);

                if (player2.pontos > 0) {
                    console.log(`📉 ${player2.nome} perdeu ${damage} ponto(s)!`);
                    player2.pontos = Math.max(0, player2.pontos - damage);
                }

                if (Math.random() > 0.5) {
                    console.log(`💨 Turbo ativado! ${player1.nome} ganhou 1 ponto extra!`);
                    player1.pontos++;
                }

            } else if (powerResult2 > powerResult1) {
                console.log(`🥊 ${player2.nome} venceu o confronto!`);

                let item = Math.random() > 0.5 ? "Casco" : "Bomba";
                let damage = item === "Bomba" ? 2 : 1;
                console.log(`💥 ${player2.nome} jogou um(a) ${item} em ${player1.nome}!`);

                if (player1.pontos > 0) {
                    console.log(`📉 ${player1.nome} perdeu ${damage} ponto(s)!`);
                    player1.pontos = Math.max(0, player1.pontos - damage);
                }

                if (Math.random() > 0.5) {
                    console.log(`💨 Turbo ativado! ${player2.nome} ganhou 1 ponto extra!`);
                    player2.pontos++;
                }

            } else {
                console.log("Rapaazzzzzzz, que loucura! Empatou! Ninguém perdeu pontos!");
            }

        }

        //verificar vencedor
        if (block === "RETA" || block === "CURVA") {
            if (totalTestSkill1 > totalTestSkill2) {
                player1.pontos++;
                console.log(`🏁 ${player1.nome} Ganhou a rodada e ganhou 1 ponto!`);

            } else if (totalTestSkill2 > totalTestSkill1) {
                player2.pontos++;
                console.log(`🏁 ${player2.nome} Ganhou a rodada e ganhou 1 ponto!`);

            } else {
                console.log(`🏁 Que coincidência! Ninguém pontuou!`);
            }
        }

        console.log("------------------------------------------------------------")

    }

}

async function declareWinner(player1, player2) {

    console.log("🏁🏆 Vencedor da corrida: 🏆🏁")
    console.log(`${player1.nome}: ${player1.pontos} pontos`)
    console.log(`${player2.nome}: ${player2.pontos} pontos`)

    if (player1.pontos > player2.pontos) {
        console.log(`🎉 ${player1.nome} é o grande campeão! 🎉`)
    } else if (player2.pontos > player1.pontos) {
        console.log(`🎉 ${player2.nome} é o grande campeão! 🎉`)
    } else {
        console.log("Empate! 🤝")
    }

}

(async function main() {

    // Recebemos a listinha que a função nos retornou
    const jogadores = await askQuestion();
    
    // E desempacotamos nos respectivos player1 e player2!
    const player1 = jogadores.player1;
    const player2 = jogadores.player2;

    console.log(`🏁🚨 Corrida entre ${player1.nome}
         e ${player2.nome} começou! 🏁🚨`
    );

    await playRaceEngine(player1, player2);
    await declareWinner(player1, player2);

})();//função auto-invocavel

