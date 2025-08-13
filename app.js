let listaDeNumerosSorteados = [];
let numeroLimite= 10
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag,texto){ 
    let variavel = document.querySelector(tag);
    variavel.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate:1.2});
}
exibirTextoInicial();
function exibirTextoInicial(){
exibirTextoNaTela ("h1","Jogo do número secreto");
exibirTextoNaTela ("p", "Escolha um número entre 1 e 10");
}
function gerarNumeroAleatorio() { 
    let numeroEscolhido = Math.floor(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    if (quantidadeDeElementosNaLista = numeroLimite){
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio
    }
    else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}
function verificarChute(){  
    let chute = document.querySelector("input").value;
    chute = parseInt(chute);
    if (chute == numeroSecreto){
        exibirTextoNaTela("h1", "Acertou!");
        let palavraTentativas = tentativas > 1 ? "tentativas" : "tentativa";
        let mensagemTentativas = `Parabéns, você acertou o número secreto em ${tentativas} ${palavraTentativas}`;
        exibirTextoNaTela("p", mensagemTentativas);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } 
    else{
     if(chute < numeroSecreto){
        exibirTextoNaTela("h1", "Errou!");
        exibirTextoNaTela("p", "Infelizmente, você errou o número secreto é um número maior!");
     } else {
        exibirTextoNaTela("h1", "Errou!");
        exibirTextoNaTela("p", "Infelizmente, você errou o número secreto é um número menor!");
    } tentativas++;
    limparCampo();
}
}
function limparCampo(){
    chute = document.querySelector("input");
    chute.value = "";

}
function reiniciarJogo(){
    gerarNumeroAleatorio();
    tentativas = 1
    limparCampo();
    exibirTextoInicial();
    document.getElementById("reiniciar").getAttribute('disabled',true);
}