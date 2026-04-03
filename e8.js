console.log("Sorteando 5 valores aleatórios entre 0 e 100:");

for (let i = 0; i < 5; i++) {
    let valorAleatorio = Math.floor(Math.random() * 101);
    console.log("Valor " + (i + 1) + ": " + valorAleatorio);
}