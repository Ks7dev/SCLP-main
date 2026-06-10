const unidadesMassa = [
  {
    sigla: "kg",
    nome: "Quilograma",
    simbolo: "kg",
    fatorEmGramas: 1000
  },
  {
    sigla: "g",
    nome: "Grama",
    simbolo: "g",
    fatorEmGramas: 1
  },
  {
    sigla: "mg",
    nome: "Miligramas",
    simbolo: "mg",
    fatorEmGramas: 0.001
  },
  {
    sigla: "t",
    nome: "Tonelada",
    simbolo: "t",
    fatorEmGramas: 1000000
  },
  {
    sigla: "lb",
    nome: "Libra",
    simbolo: "lb",
    fatorEmGramas: 453.59237
  },
  {
    sigla: "oz",
    nome: "Onca",
    simbolo: "oz",
    fatorEmGramas: 28.349523125
  }
];

function obterUnidadeMassa(sigla) {
  return unidadesMassa.find((unidade) => unidade.sigla === sigla);
}

function criarOpcoesMassa(unidadeSelecionada, unidadeBloqueada = "") {
  return unidadesMassa
    .filter(({ sigla }) => sigla !== unidadeBloqueada)
    .map(
      ({ sigla, simbolo, nome }) => `
        <option value="${sigla}" ${sigla === unidadeSelecionada ? "selected" : ""}>
          ${simbolo} - ${nome}
        </option>
      `
    )
    .join("");
}

function formatarNumeroMassa(valor) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 6
  }).format(valor);
}

function converterMassaValor(valor, unidadeOrigemSigla, unidadeDestinoSigla) {
  const unidadeOrigem = obterUnidadeMassa(unidadeOrigemSigla);
  const unidadeDestino = obterUnidadeMassa(unidadeDestinoSigla);

  if (!unidadeOrigem || !unidadeDestino) {
    throw new Error("Selecione unidades validas para realizar a conversao.");
  }

  const valorEmGramas = valor * unidadeOrigem.fatorEmGramas;

  return valorEmGramas / unidadeDestino.fatorEmGramas;
}

window.converterMassaValor = converterMassaValor;
window.formatarNumeroMassa = formatarNumeroMassa;
