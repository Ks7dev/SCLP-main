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

function atualizarSelectVelocidadeDestino(unidadeDestinoPreferida) {
  const selectOrigem = document.getElementById("velocidade-origem");
  const selectDestino = document.getElementById("velocidade-destino");

  if (!selectOrigem || !selectDestino) {
    return;
  }

  const unidadeOrigem = selectOrigem.value;
  const unidadeDestinoAtual = unidadeDestinoPreferida || selectDestino.value;
  const unidadeDestino =
    unidadeDestinoAtual && unidadeDestinoAtual !== unidadeOrigem
      ? unidadeDestinoAtual
      : unidadesVelocidade.find(({ sigla }) => sigla !== unidadeOrigem)?.sigla || "mph";

  selectDestino.innerHTML = criarOpcoesVelocidade(unidadeDestino, unidadeOrigem);
  window.garantirValorSelect?.(selectDestino, unidadeDestino);
}

function converterVelocidade(event) {
  if (event) {
    event.preventDefault();
  }

  const valorInput = document.getElementById("valor-velocidade");
  const selectOrigem = document.getElementById("velocidade-origem");
  const selectDestino = document.getElementById("velocidade-destino");
  const resultado = document.getElementById("resultado-velocidade");
  const formula = document.getElementById("formula-velocidade");
  const info = document.getElementById("info-velocidade");

  if (!valorInput || !selectOrigem || !selectDestino || !resultado || !formula || !info) {
    return;
  }

  const valor = window.obterNumeroCampo?.(valorInput);
  const unidadeOrigem = obterUnidadeVelocidade(selectOrigem.value);
  const unidadeDestino = obterUnidadeVelocidade(selectDestino.value);

  if (!Number.isFinite(valor) || valor < 0 || !unidadeOrigem || !unidadeDestino) {
    resultado.textContent = "0";
    formula.textContent = "Informe um valor valido e selecione duas unidades.";
    info.textContent = "Unidades suportadas: km/h, mph, m/s, ft/s, kn e Mach.";
    return;
  }

  const valorConvertido = converterVelocidadeValor(valor, unidadeOrigem.sigla, unidadeDestino.sigla);

  resultado.textContent = `${formatarNumeroVelocidade(valorConvertido)} ${unidadeDestino.simbolo}`;
  formula.textContent = `${formatarNumeroVelocidade(valor)} ${unidadeOrigem.simbolo} equivalem a ${formatarNumeroVelocidade(
    valorConvertido
  )} ${unidadeDestino.simbolo}.`;
  info.textContent = `Base de calculo: 1 ${unidadeOrigem.simbolo} = ${formatarNumeroVelocidade(
    unidadeOrigem.fatorEmMetrosPorSegundo
  )} m/s | 1 ${unidadeDestino.simbolo} = ${formatarNumeroVelocidade(
    unidadeDestino.fatorEmMetrosPorSegundo
  )} m/s`;
}

function inicializarEventosConversorVelocidade() {
  const form = document.getElementById("form-conversor-velocidade");
  const selectOrigem = document.getElementById("velocidade-origem");
  const selectDestino = document.getElementById("velocidade-destino");
  const botaoInverter = document.getElementById("inverter-velocidades");

  if (!form || !selectOrigem || !selectDestino || !botaoInverter) {
    return;
  }

  selectOrigem.innerHTML = criarOpcoesVelocidade("kmh");
  window.garantirValorSelect?.(selectOrigem, "kmh");
  atualizarSelectVelocidadeDestino("mph");

  selectOrigem.addEventListener("change", () => {
    atualizarSelectVelocidadeDestino();
  });

  botaoInverter.addEventListener("click", () => {
    window.inverterValoresSelect?.({
      selectOrigem,
      selectDestino,
      atualizarDestino: (origemAtual) => {
        selectOrigem.innerHTML = criarOpcoesVelocidade(selectDestino.value);
        atualizarSelectVelocidadeDestino(origemAtual);
      },
      aoFinalizar: converterVelocidade
    });
  });

  form.addEventListener("submit", converterVelocidade);
}

async function renderizarConversorVelocidade() {
  await window.carregarConteudoFerramenta({
    caminhoConteudo: "./componentes/Conversor_velocidade/ConversorVelocidade.html",
    inicializar: inicializarEventosConversorVelocidade,
    mensagemErro: "Nao foi possivel carregar o componente do conversor de velocidade."
  });
}

window.renderizarConversorVelocidade = renderizarConversorVelocidade;
