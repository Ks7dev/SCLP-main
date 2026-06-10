const classificacoesIMC = {
  masculino: [
    {
      limite: 18.5,
      rotulo: "Abaixo do peso",
      descricao: "Seu IMC esta abaixo da faixa recomendada."
    },
    {
      limite: 24.9,
      rotulo: "Peso normal",
      descricao: "Seu IMC esta dentro da faixa considerada saudavel."
    },
    {
      limite: 29.9,
      rotulo: "Sobrepeso",
      descricao: "Seu IMC indica atencao com alimentacao e rotina."
    },
    {
      limite: Number.POSITIVE_INFINITY,
      rotulo: "Obesidade",
      descricao: "Seu IMC esta acima da faixa recomendada."
    }
  ],
  feminino: [
    {
      limite: 18.5,
      rotulo: "Abaixo do peso",
      descricao: "Seu IMC esta abaixo da faixa recomendada."
    },
    {
      limite: 23.9,
      rotulo: "Peso normal",
      descricao: "Seu IMC esta dentro da faixa considerada saudavel."
    },
    {
      limite: 28.9,
      rotulo: "Sobrepeso",
      descricao: "Seu IMC indica atencao com alimentacao e rotina."
    },
    {
      limite: Number.POSITIVE_INFINITY,
      rotulo: "Obesidade",
      descricao: "Seu IMC esta acima da faixa recomendada."
    }
  ]
};

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function obterFaixasIMC(genero) {
  return classificacoesIMC[genero] || classificacoesIMC.masculino;
}

function classificarIMC(imc, genero) {
  const faixas = obterFaixasIMC(genero);

  return faixas.find(({ limite }) => imc <= limite) || faixas[faixas.length - 1];
}

function formatarNumeroIMC(valor) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(valor);
}

function obterResumoFaixasIMC(genero) {
  if (genero === "feminino") {
    return "Faixas usadas: abaixo de 18,5, normal ate 23,9, sobrepeso ate 28,9 e obesidade acima disso.";
  }

  return "Faixas usadas: abaixo de 18,5, normal ate 24,9, sobrepeso ate 29,9 e obesidade acima disso.";
}

window.calcularIMC = calcularIMC;
window.classificarIMC = classificarIMC;
window.formatarNumeroIMC = formatarNumeroIMC;
window.obterResumoFaixasIMC = obterResumoFaixasIMC;
