let valorProduto = 200.00;

let formaPagamento = "cartao_3x_mais"; 
let valorFinal = 0;

if (formaPagamento === "pix/dinheiro") {
    valorFinal = valorProduto - (valorProduto * 0.15);
} else if (formaPagamento === "cartao_vista") {
    valorFinal = valorProduto - (valorProduto * 0.10);
} else if (formaPagamento === "cartao_2x") {
    valorFinal = valorProduto; // Sem juros
} else if (formaPagamento === "cartao_3x_mais") {
    valorFinal = valorProduto + (valorProduto * 0.10);
}

console.log("Valor original do produto: R$ " + valorProduto.toFixed(2));
console.log("Valor final a pagar: R$ " + valorFinal.toFixed(2));