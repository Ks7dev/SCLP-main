const unidadesTemperatura = [
  {
    sigla: "c",
    nome: "Celsius",
    simbolo: "°C",
    paraKelvin: (valor) => valor + 273.15,
    deKelvin: (valor) => valor - 273.15
  },
  {
    sigla: "f",
    nome: "Fahrenheit",
    simbolo: "°F",
    paraKelvin: (valor) => ((valor - 32) * 5) / 9 + 273.15,
    deKelvin: (valor) => ((valor - 273.15) * 9) / 5 + 32
  },
  {
    sigla: "k",
    nome: "Kelvin",
    simbolo: "K",
    paraKelvin: (valor) => valor,
    deKelvin: (valor) => valor
  }
];

function obterUnidadeTemperatura(sigla) {
  return unidadesTemperatura.find((unidade) => unidade.sigla === sigla);
}

function criarOpcoesTemperatura(unidadeSelecionada, unidadeBloqueada = "") {
  return unidadesTemperatura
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

function formatarNumeroTemperatura(valor) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(valor);
}

function converterTemperaturaValor(valor, unidadeOrigemSigla, unidadeDestinoSigla) {
  const unidadeOrigem = obterUnidadeTemperatura(unidadeOrigemSigla);
  const unidadeDestino = obterUnidadeTemperatura(unidadeDestinoSigla);

  if (!unidadeOrigem || !unidadeDestino) {
    throw new Error("Selecione unidades validas para realizar a conversao.");
  }

  const valorEmKelvin = unidadeOrigem.paraKelvin(valor);

  return unidadeDestino.deKelvin(valorEmKelvin);
}

function obterResumoEscalaTemperatura(unidade) {
  if (!unidade) {
    return "";
  }

  if (unidade.sigla === "c") {
    return "Agua congela a 0 °C e ferve a 100 °C.";
  }

  if (unidade.sigla === "f") {
    return "Agua congela a 32 °F e ferve a 212 °F.";
  }

  return "Zero absoluto corresponde a 0 K.";
}

window.converterTemperaturaValor = converterTemperaturaValor;
window.formatarNumeroTemperatura = formatarNumeroTemperatura;
