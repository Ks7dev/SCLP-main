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

function atualizarSelectTemperaturaDestino(unidadeDestinoPreferida) {
  const selectOrigem = document.getElementById("temperatura-origem");
  const selectDestino = document.getElementById("temperatura-destino");

  if (!selectOrigem || !selectDestino) {
    return;
  }

  const unidadeOrigem = selectOrigem.value;
  const unidadeDestinoAtual = unidadeDestinoPreferida || selectDestino.value;
  const unidadeDestino =
    unidadeDestinoAtual && unidadeDestinoAtual !== unidadeOrigem
      ? unidadeDestinoAtual
      : unidadesTemperatura.find(({ sigla }) => sigla !== unidadeOrigem)?.sigla || "f";

  selectDestino.innerHTML = criarOpcoesTemperatura(unidadeDestino, unidadeOrigem);
  window.garantirValorSelect?.(selectDestino, unidadeDestino);
}

function converterTemperatura(event) {
  if (event) {
    event.preventDefault();
  }

  const valorInput = document.getElementById("valor-temperatura");
  const selectOrigem = document.getElementById("temperatura-origem");
  const selectDestino = document.getElementById("temperatura-destino");
  const resultado = document.getElementById("resultado-temperatura");
  const formula = document.getElementById("formula-temperatura");
  const info = document.getElementById("info-temperatura");

  if (!valorInput || !selectOrigem || !selectDestino || !resultado || !formula || !info) {
    return;
  }

  const valor = window.obterNumeroCampo?.(valorInput);
  const unidadeOrigem = obterUnidadeTemperatura(selectOrigem.value);
  const unidadeDestino = obterUnidadeTemperatura(selectDestino.value);

  if (!Number.isFinite(valor) || !unidadeOrigem || !unidadeDestino) {
    resultado.textContent = "0";
    formula.textContent = "Informe um valor valido e selecione duas unidades.";
    info.textContent = "Unidades suportadas: Celsius, Fahrenheit e Kelvin.";
    return;
  }

  const valorConvertido = converterTemperaturaValor(valor, unidadeOrigem.sigla, unidadeDestino.sigla);

  resultado.textContent = `${formatarNumeroTemperatura(valorConvertido)} ${unidadeDestino.simbolo}`;
  formula.textContent = `${formatarNumeroTemperatura(valor)} ${unidadeOrigem.simbolo} equivalem a ${formatarNumeroTemperatura(
    valorConvertido
  )} ${unidadeDestino.simbolo}.`;
  info.textContent = `${obterResumoEscalaTemperatura(unidadeOrigem)} ${obterResumoEscalaTemperatura(
    unidadeDestino
  )}`;
}

function inicializarEventosConversorTemperatura() {
  const form = document.getElementById("form-conversor-temperatura");
  const selectOrigem = document.getElementById("temperatura-origem");
  const selectDestino = document.getElementById("temperatura-destino");
  const botaoInverter = document.getElementById("inverter-temperaturas");

  if (!form || !selectOrigem || !selectDestino || !botaoInverter) {
    return;
  }

  selectOrigem.innerHTML = criarOpcoesTemperatura("c");
  window.garantirValorSelect?.(selectOrigem, "c");
  atualizarSelectTemperaturaDestino("f");

  selectOrigem.addEventListener("change", () => {
    atualizarSelectTemperaturaDestino();
  });

  botaoInverter.addEventListener("click", () => {
    window.inverterValoresSelect?.({
      selectOrigem,
      selectDestino,
      atualizarDestino: (origemAtual) => {
        selectOrigem.innerHTML = criarOpcoesTemperatura(selectDestino.value);
        atualizarSelectTemperaturaDestino(origemAtual);
      },
      aoFinalizar: converterTemperatura
    });
  });

  form.addEventListener("submit", converterTemperatura);
}

async function renderizarConversorTemperatura() {
  await window.carregarConteudoFerramenta({
    caminhoConteudo: "./componentes/Conversor_Temperatura/ConversorTemperatura.html",
    inicializar: inicializarEventosConversorTemperatura,
    mensagemErro: "Nao foi possivel carregar o componente do conversor de temperatura."
  });
}

window.renderizarConversorTemperatura = renderizarConversorTemperatura;
