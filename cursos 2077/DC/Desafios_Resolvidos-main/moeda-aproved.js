// --- Conversor de Moedas ---
//  O objetivo deste código é simular um conversor de moedas simples, 
// onde o usuário pode converter um valor em dólares para reais usando uma taxa de câmbio fixa. 
// Identifique os erros presentes no código e corrija-os para que o conversor funcione corretamente.

//Codigo original
/*
const taxaDolar = "5,50";

function converterParaReal(valorDolar) {
  let resultado = valorDolar * taxaDolar;
  return resultado;
}

console.log("O valor convertido é de : R$ " + resultado);

const transacao = {
  usuario: "Carlos",
  valor: "100,00",
  concluida: true,
};

const valorFinal = converterParaReal;

if (transacao.concluida == "sim") {
  console.log("O valor convertido para " + transacao.usuario + " é: " + valorFinal);
}
if (transacao.concluida == "não") {
  console.log("Erro no processamento.");
}

*/
//Codigo Corrigido

const taxaDolar = 5.50; // Corrigido para ser um número decimal em vez de uma string.

function converterParaReal(valorDolar) {
  let resultado = valorDolar * taxaDolar;
  return resultado;
}

const transacao = {
  usuario: "Carlos",
  valor: 100.00, // Corrigido para ser um número decimal em vez de uma string.
  concluida: true,
};

const valorFinal = converterParaReal(transacao.valor); // Corrigido para chamar a função converterParaReal com o valor da transação q está contido dentro do objeto transacao.

if (transacao.concluida == true) {
  console.log(`O valor convertido para ${transacao.usuario} é: R$ ${valorFinal.toFixed(2).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`); // Corrigido para exibir o valor convertido corretamente e para otimizar a concatenação de strings usando boas práticas de template literals e realizar a formatação do valor para moeda brasileira junto a redução de casas decimais.
}
if (transacao.concluida == false) {
  console.log("Erro no processamento.");
}

