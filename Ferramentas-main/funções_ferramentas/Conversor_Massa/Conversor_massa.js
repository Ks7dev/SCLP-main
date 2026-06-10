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

function atualizarSelectMassaDestino(unidadeDestinoPreferida) {
  const selectOrigem = document.getElementById("massa-origem");
  const selectDestino = document.getElementById("massa-destino");

  if (!selectOrigem || !selectDestino) {
    return;
  }

  const unidadeOrigem = selectOrigem.value;
  const unidadeDestinoAtual = unidadeDestinoPreferida || selectDestino.value;
  const unidadeDestino =
    unidadeDestinoAtual && unidadeDestinoAtual !== unidadeOrigem
      ? unidadeDestinoAtual
      : unidadesMassa.find(({ sigla }) => sigla !== unidadeOrigem)?.sigla || "g";

  selectDestino.innerHTML = criarOpcoesMassa(unidadeDestino, unidadeOrigem);
  window.garantirValorSelect?.(selectDestino, unidadeDestino);
}

function converterMassa(event) {
  if (event) {
    event.preventDefault();
  }

  const valorInput = document.getElementById("valor-massa");
  const selectOrigem = document.getElementById("massa-origem");
  const selectDestino = document.getElementById("massa-destino");
  const resultado = document.getElementById("resultado-massa");
  const formula = document.getElementById("formula-massa");
  const info = document.getElementById("info-massa");

  if (!valorInput || !selectOrigem || !selectDestino || !resultado || !formula || !info) {
    return;
  }

  const valor = window.obterNumeroCampo?.(valorInput);
  const unidadeOrigem = obterUnidadeMassa(selectOrigem.value);
  const unidadeDestino = obterUnidadeMassa(selectDestino.value);

  if (!Number.isFinite(valor) || valor < 0 || !unidadeOrigem || !unidadeDestino) {
    resultado.textContent = "0";
    formula.textContent = "Informe um valor valido e selecione duas unidades.";
    info.textContent = "Unidades suportadas: kg, g, mg, t, lb e oz.";
    return;
  }

  const valorConvertido = converterMassaValor(valor, unidadeOrigem.sigla, unidadeDestino.sigla);

  resultado.textContent = `${formatarNumeroMassa(valorConvertido)} ${unidadeDestino.simbolo}`;
  formula.textContent = `${formatarNumeroMassa(valor)} ${unidadeOrigem.simbolo} equivalem a ${formatarNumeroMassa(
    valorConvertido
  )} ${unidadeDestino.simbolo}.`;
  info.textContent = `Base de calculo: 1 ${unidadeOrigem.simbolo} = ${formatarNumeroMassa(
    unidadeOrigem.fatorEmGramas
  )} g | 1 ${unidadeDestino.simbolo} = ${formatarNumeroMassa(unidadeDestino.fatorEmGramas)} g`;
}

function inicializarEventosConversorMassa() {
  const form = document.getElementById("form-conversor-massa");
  const selectOrigem = document.getElementById("massa-origem");
  const selectDestino = document.getElementById("massa-destino");
  const botaoInverter = document.getElementById("inverter-massas");

  if (!form || !selectOrigem || !selectDestino || !botaoInverter) {
    return;
  }

  selectOrigem.innerHTML = criarOpcoesMassa("kg");
  window.garantirValorSelect?.(selectOrigem, "kg");
  atualizarSelectMassaDestino("lb");

  selectOrigem.addEventListener("change", () => {
    atualizarSelectMassaDestino();
  });

  botaoInverter.addEventListener("click", () => {
    window.inverterValoresSelect?.({
      selectOrigem,
      selectDestino,
      atualizarDestino: (origemAtual) => {
        selectOrigem.innerHTML = criarOpcoesMassa(selectDestino.value);
        atualizarSelectMassaDestino(origemAtual);
      },
      aoFinalizar: converterMassa
    });
  });

  form.addEventListener("submit", converterMassa);
}

async function renderizarConversorMassa() {
  await window.carregarConteudoFerramenta({
    caminhoConteudo: "./componentes/Conversor_Massa/ConversorMassa.html",
    inicializar: inicializarEventosConversorMassa,
    mensagemErro: "Nao foi possivel carregar o componente do conversor de massa."
  });
}

window.renderizarConversorMassa = renderizarConversorMassa;
