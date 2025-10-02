const readline = require("readline");

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout

})

const numerosecreto = Math.floor(Math.random() * 10) +1// de 1 a 10
let tentativas = 3

function perguntar() {
    if (tentativas > 0) {
        rl.question(`Digite o numero entre 1 e 10 (Tentativas restantes: ${tentativas}):`, (resposta) => {
            let chute = parseInt(resposta);

             if (chute === numerosecreto) {
                console.log("Parabens! Voce acertou o numero secreto!");
                rl.close();
             }  else {
                tentativas--;
                if (tentativas === 0) {
                    console.log(`fim de jogo o numero secreto era ${numerosecreto}.`);
                    rl.close();
                } else {
                    if(chute < numerosecreto) {
                        console.log("dica: o muero secreto e MAIOR.");
                    }   else {
                        console.log("dica: o numero secreto e MENOR.");
                    }   
                    perguntar();// chama de novo (white implicto)
                }
             }
    })
}
}
perguntar();