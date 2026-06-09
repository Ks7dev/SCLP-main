// --- Calculadora de Consumo de Combustível ---

// Codigo original
/*
const precos = {
  gasolina: 5.8,
  alcool: 3.9,
  diesel: "6.20",
};

function calcularGasto(distancia, consumoKml, tipoCombustivel) {
  let precoUnitario = tipoCombustivel;

  let litrosNecessarios = distancia / consumoKml;
  let custoTotal = litrosNecessarios * precoUnitario;

  return custoTotal;
}

const viagem = {
  destino: "Litoral",
  distancia: "200",
  veiculo: "Corsa",
};

const resultadoGasolina = calcularGasto(viagem.distancia, 10, precos.gasolina);

console.log("Viagem para: " + viagem.destino);
console.log("Custo estimado no Diesel: R$ " + calcularGasto(200, 15, precos.diesel));
console.log("Custo estimado na Gasolina: R$ " + custoTotal);

if (precos.alcool < 4) {
  const mensagem = "O álcool está compensando!";
}

console.log(mensagem);
*/

// Codigo Corrigo

const precos = {
  gasolina: 5.8,
  alcool: 3.9,
  diesel: 6.20, // corrigido para armazenar o preço do diesel como um número decimal ao invés de uma string, facilitando os cálculos posteriores.
};

function calcularGasto(distancia, consumoKml, tipoCombustivel) {
  let precoUnitario = tipoCombustivel;
  
  let litrosNecessarios = distancia / consumoKml;
  let custoTotal = litrosNecessarios * precoUnitario;
  return custoTotal;
}

const viagem = {
  destino: "Litoral",
  distancia: 200, // corrigido para armazenar a distância como um número inteiro ao invés de uma string, facilitando os cálculos posteriores.
  veiculo: "Corsa",
  consumo_do_veiculo: 10, // adicionado a propriedade consumo_do_veiculo para armazenar o consumo do veículo, corrigindo a falta dessa informação que é essencial para o cálculo do gasto total.
};

const custoTotal = calcularGasto(viagem.distancia, viagem.consumo_do_veiculo, precos.gasolina); // corrigido para usar a função calcularGasto e armazenar o resultado em custoTotal junto a sintaxe correta para acessar as propriedades do objeto viagem e utilização das variaveis corretas anteriromente armazenadas.
console.log(`Viagem para: ${viagem.destino}`); // corrigido para otimizar a exibição do destino utilizando template literals para melhor legibilidade.
console.log(`Custo estimado no Diesel: R$ ${calcularGasto(viagem.distancia, viagem.consumo_do_veiculo, precos.diesel)}`); // corrigido para usar a função calcularGasto e acessar as propriedades do objeto viagem corretamente, em especifico o consumo do veiculo, e otimizado para melhor exibição do custo total do diesel utilizando template literals para melhor legibilidade.
console.log(`Custo estimado na Gasolina: R$ ${custoTotal}`); // corrido para otimizar a exibição do custo total da gasolina utilizando template literals para melhor legibilidade.
console.log(`Custo estimado no Álcool: R$ ${calcularGasto(viagem.distancia, viagem.consumo_do_veiculo, precos.alcool)}`); // adicionado para calcular e exibir o custo total do álcool utilizando a função calcularGasto e acessando as propriedades do objeto viagem corretamente, em especifico o consumo do veiculo, e otimizado para melhor exibição do custo total do álcool utilizando template literals para melhor legibilidade.

if (precos.alcool < 4) {
  console.log("O álcool está compensando!"); // corrigido o bloco condicional para imprimir a mensagem diretamente se o resultado for verdadeiro.
}

//PATO