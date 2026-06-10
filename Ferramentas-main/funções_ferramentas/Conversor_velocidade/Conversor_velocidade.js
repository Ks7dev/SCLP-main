const unidadesVelocidade = [
  {
    sigla: "kmh",
    nome: "Quilometro por hora",
    simbolo: "km/h",
    fatorEmMetrosPorSegundo: 1000 / 3600
  },
  {
    sigla: "mph",
    nome: "Milha por hora",
    simbolo: "mph",
    fatorEmMetrosPorSegundo: 1609.344 / 3600
  },
  {
    sigla: "ms",
    nome: "Metro por segundo",
    simbolo: "m/s",
    fatorEmMetrosPorSegundo: 1
  },
  {
    sigla: "fts",
    nome: "Pe por segundo",
    simbolo: "ft/s",
    fatorEmMetrosPorSegundo: 0.3048
  },
  {
    sigla: "kn",
    nome: "No",
    simbolo: "kn",
    fatorEmMetrosPorSegundo: 1852 / 3600
  },
  {
    sigla: "mach",
    nome: "Mach",
    simbolo: "Mach",
    fatorEmMetrosPorSegundo: 343
  }
];

function obterUnidadeVelocidade(sigla) {
  return unidadesVelocidade.find((unidade) => unidade.sigla === sigla);
}

function criarOpcoesVelocidade(unidadeSelecionada, unidadeBloqueada = "") {
  return unidadesVelocidade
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

function formatarNumeroVelocidade(valor) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4
  }).format(valor);
}

function converterVelocidadeValor(valor, unidadeOrigemSigla, unidadeDestinoSigla) {
  const unidadeOrigem = obterUnidadeVelocidade(unidadeOrigemSigla);
  const unidadeDestino = obterUnidadeVelocidade(unidadeDestinoSigla);

  if (!unidadeOrigem || !unidadeDestino) {
    throw new Error("Selecione unidades validas para realizar a conversao.");
  }

  const valorEmMetrosPorSegundo = valor * unidadeOrigem.fatorEmMetrosPorSegundo;

  return valorEmMetrosPorSegundo / unidadeDestino.fatorEmMetrosPorSegundo;
}

window.converterVelocidadeValor = converterVelocidadeValor;
window.formatarNumeroVelocidade = formatarNumeroVelocidade;
