// --- Sistema de compras ---
// O objetivo deste código é simular um sistema de compras simples, onde o usuário pode aplicar um desconto em um produto e atualizar o estoque. Identifique os erros presentes no código e corrija-os para que o sistema funcione corretamente.

//codigo original
/*
const produto = {
  nome: "Teclado Gamer",
  preco: "150,00",
  estoque: 10,
};

function aplicarDesconto(valor) {
  return valor - 20;
}

const precoFinal = aplicarDesconto(preco);

produto.estoque = produto.estoque - "um";

console.log("Produto: " + produto.nome);
console.log("Preço com desconto: " + precoFinal);
console.log("Estoque atual: " + produto.estoque);
*/

//codigo corrigido 
const produto = {
  nome: "Teclado Gamer",
  preco: 150.00, // Corrigido para número
  estoque: 10,
};

function aplicarDesconto(valor) {
  return valor - 20;
}

const precoFinal = aplicarDesconto(produto.preco); // Corrigido para usar produto.preco a Variavel condida dentro do objeto produto.
  
produto.estoque = produto.estoque - 1; // Corrigido para subtrair 1 (uma unidade) do estoque, alterado de (string) "um" para numero 1 (inteiro). 

console.log("Produto: " + produto.nome);
console.log("Preço com desconto: " + precoFinal.toFixed(2));  // Corrigido/Otimizado(boas praticas eu acho,kkkk) para exibir o preço com duas casas decimais usando toFixed(2).
console.log("Estoque atual: " + produto.estoque);    
