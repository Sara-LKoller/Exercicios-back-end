let salarioBruto = 3200.00;
let percentualINSS = 11;
let valorDesconto = (salarioBruto * percentualINSS) / 100;
let salarioLiquido = salarioBruto - valorDesconto;

console.log("Salário Bruto: R$ " + salarioBruto.toFixed(2));
console.log("Desconto INSS (" + percentualINSS + "%): R$ " + valorDesconto.toFixed(2));
console.log("Salário Líquido Final: R$ " + salarioLiquido.toFixed(2));