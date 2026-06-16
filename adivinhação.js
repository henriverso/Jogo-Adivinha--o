
/*
1. fazer o site escolher um número (FEITO)
2. pegar o palpite do usuário e colocar me uma variável (FEITO)
3. fazer um função que vê se o palpite é o correto (FEITO)
 3.1 caso seja escrever "Você Venceu!" (FEITO)
 3.2 caso não seja dar dicas (é maior ou é menor) (FEITO)
4. exibir as vidas do usuário
 4.1 caso erre -1 vida (FEITO)
5. exibir as mensagens no html (FEITO)
6. corrigir para não aceitar não numeros ou decimais
7. corrigir para as vidas não ficarem negativas  /  nao conseguir jogar mais dps q as vidas acabam
8. colocar o texto de dica em baixo do sera que acetou
9.botao de resetar (ESCONDIDO E NAO ESCONDIDO)
*/




/* SORTEADOR DE NÚMERO */
let numeroSorteado = Math.floor(Math.random() * 100) + 1;
console.log(numeroSorteado)

/* NÚMERO DE TENTATIVAS */


let chancesRestantes = 10;

let tentativas = 0;

/* VERIFICAR O PALPITE */

function verificarPalpite(){
let palpite = Number(document.getElementById('palpite').value);
    if (palpite === numeroSorteado){
        document.getElementById("mensagemResultado").innerHTML ="Parabéns! Você acertou!";
        document.getElementById("btn-chutar").style.display = 'none';
        document.getElementById("btn-reiniciar").style.display = 'inline';
    } else {
        chancesRestantes--;
        if (chancesRestantes === 0) {
            document.getElementById("mensagemResultado").innerHTML ="Você não conseguiu adivinhar... O número secreto era " + numeroSorteado + "...";
                document.getElementById("btn-chutar").style.display = 'none';
                document.getElementById("btn-reiniciar").style.display = 'inline';
        } else {
            darDica(palpite, numeroSorteado);
            document.getElementById("mensagemResultado").innerHTML = `Errou! Você ainda tem ${chancesRestantes} chances.`;
        }
    }
}

/* DICAS */

function darDica(numeroSorteado, palpite){
    if (palpite > numeroSorteado){
        document.getElementById("mensagemDica").innerHTML = "O número sorteado é maior!";
    } else {
        document.getElementById("mensagemDica").innerHTML = "O número sorteado é menor!";
    }
}

/* PERDEU */

function resetarJogo(){
    chancesRestantes = 10
    tentativas = 0
    numeroSorteado = Math.floor(Math.random() * 100) + 1;
    document.getElementById("mensagem").innerHTML = "Novo jogo! Tente adivinhar o número.";
    document.getElementById("palpite").value = "";
    document.getElementById("btn-chutar").style.display = 'inline';
    document.getElementById

}

/* CONTADOR DE VIDAS */