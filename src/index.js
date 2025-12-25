function calcularNivel(vitorias, derrotas){
let nivel = ""
let SaldoVitorias = (vitorias - derrotas)

if (SaldoVitorias <= 10){
    nivel = "Ferro"
} else if (SaldoVitorias >= 11 && SaldoVitorias <= 20){
    nivel = "Bronze"
} else if (SaldoVitorias >= 21 && SaldoVitorias <= 50){
    nivel = "Prata"
} else if (SaldoVitorias >= 51 && SaldoVitorias <= 80){
    nivel = "Ouro"
} else if (SaldoVitorias >= 81 && SaldoVitorias <= 90){
    nivel = "Diamante"
} else if (SaldoVitorias >= 91 && SaldoVitorias <= 100){
    nivel = "Lendario"
} else if (SaldoVitorias >= 101){
    nivel = "Imortal"
}
return {nivel, SaldoVitorias}

}

for ( let i = 0; i <=5 ; i++){

}

let resultado = calcularNivel(30, 15)

console.log(`Seu nivel é: ${resultado.nivel} com um saldo de vitórias de: ${resultado.SaldoVitorias}`)