let peso = 75.0;
let altura = 1.75;

let imc = peso / (altura * altura);

console.log("Seu IMC é: " + imc.toFixed(1));

if (imc < 18.5) {
    console.log("Condição: Abaixo do peso");
} else if (imc >= 18.5 && imc < 25.0) {
    console.log("Condição: Peso ideal (parabéns)");
} else if (imc >= 25.0 && imc < 30.0) {
    console.log("Condição: Levemente acima do peso");
} else {
    console.log("Condição: Acima do peso");
}