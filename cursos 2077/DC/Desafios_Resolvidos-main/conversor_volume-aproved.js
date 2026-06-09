// --- Conversor de Medidas de Fábrica ---

//Codigo original

/*
const mlPorLitro = "1000";

function converterMlParaLitro(quantidadeMl) {
  const resultado = quantidadeMl * mlPorLitro;
  return resultado;
}

function converterLitroParaMl(quantidadeLitros) {
  const resultado = quantidadeLitros + mlPorLitro;
  return resultado;
}

const producaoDia = {
  lote1: 5000, // ml
  lote2: 2, // litros
};

const calculoLote1 = converterMlParaLitro(producaoDia.lote1);
const calculoLote2 = converterLitroParaMl(producaoDia.lote2);

console.log("--- Relatório de Produção ---");
console.log("Lote 1 (5000ml em Litros): " + calculoLote1 + "L");
console.log("Lote 2 (2L em Mililitros): " + calculoLote2 + "ml");

const estoqueBaixo = true;

if ((producaoDia.lote1 = 0)) {
  console.log("Atenção: Estoque zerado!");
}

*/
//Codigo corrigido

const mlPorLitro = 1000; // Corrigido variavel de string para numero inteiro

function converterMlParaLitro(quantidadeMl) {
  const resultado = quantidadeMl / mlPorLitro; // Corrigido para dividir a quantidade em ml por mlPorLitro para obter o resultado em litros
  return resultado;
}

function converterLitroParaMl(quantidadeLitros) {
  const resultado = quantidadeLitros * mlPorLitro; // Corrigido para multiplicar a quantidade em litros por mlPorLitro para obter o resultado em ml
  return resultado;
}

const producaoDia = {
  lote1: 5000, // ml
  lote2: 2, // litros
};

const calculoLote1 = converterMlParaLitro(producaoDia.lote1);
const calculoLote2 = converterLitroParaMl(producaoDia.lote2);

console.log("--- Relatório de Produção ---");
console.log(`Lote 1 (${producaoDia.lote1}ml em Litros): ${calculoLote1}L`); // Corrigido para usar template literals para exibir o resultado de forma mais clara e legível.
console.log(`Lote 2 (${producaoDia.lote2}L em Mililitros): ${calculoLote2}ml`); // Corrigido para usar template literals para exibir o resultado de forma mais clara e legível.






function verificarEstoque(producaoDia) {
  for (let chave in producaoDia) {
    if (producaoDia[chave] === 0) {
      console.log(`Atenção: Estoque zerado do ${chave}!`);
    }
  }
} // Corrigido para criar uma função verificarEstoque que percorre os lotes de produção e verifica se algum deles está com estoque zerado, exibindo uma mensagem de alerta caso isso ocorra.

verificarEstoque(producaoDia); // Chamada da função para verificar o estoque dos lotes, passando o objeto producaoDia como argumento.


