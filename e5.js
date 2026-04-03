let nomeAluno = "Maria";
let nota1 = 8.5;
let nota2 = 6.0;
let nota3 = 7.5;
let nota4 = 9.0;

let media = (nota1 + nota2 + nota3 + nota4) / 4;

console.log("Aluno(a): " + nomeAluno);
console.log("Média Final: " + media.toFixed(2));

if (media >= 7.0) {
    console.log("Situação: Aprovado");
} else {
    console.log("Situação: Reprovado");
}