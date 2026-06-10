
const moedasFallback = [
  { sigla: "BRL", nome: "Real brasileiro" },
  { sigla: "USD", nome: "Dolar americano" }
];

const SIGLAS_FIXAS = ["BRL", "USD"];

const estadoConversorMoedas = {
  ultimaConversao: null,
  moedasDisponiveis: [],
  selecoes: {
    moeda1: null,
    moeda2: null
  }
};

function normalizarTextoPesquisa(texto = "") {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizarInputMoeda(texto = "") {
  return normalizarTextoPesquisa(texto)
    .replace(/\d+/g, "")
    .replace(/[^a-z\s/-]/g, "")
    .replace(/\s+/g, " ")
    .trimStart();
}

function formatarDescricaoMoeda({ sigla, nome }) {
  return `${sigla} - ${nome}`;
}

function obterListaMoedas(apenasFixas = false) {
  const listaBase = estadoConversorMoedas.moedasDisponiveis.length
    ? estadoConversorMoedas.moedasDisponiveis
    : moedasFallback;

  if (!apenasFixas) {
    return listaBase;
  }

  return listaBase.filter(({ sigla }) => SIGLAS_FIXAS.includes(sigla));
}

function filtrarMoedas(listaMoedas, termoPesquisa = "") {
  const termoNormalizado = normalizarTextoPesquisa(termoPesquisa);

  if (!termoNormalizado) {
    return listaMoedas;
  }

  return listaMoedas.filter(({ sigla, nome }) => {
    const descricao = normalizarTextoPesquisa(formatarDescricaoMoeda({ sigla, nome }));
    return (
      descricao.includes(termoNormalizado) ||
      normalizarTextoPesquisa(sigla) === termoNormalizado ||
      normalizarTextoPesquisa(nome).includes(termoNormalizado)
    );
  });
}

function resolverMoedaDigitada(valorDigitado, moedaBloqueada = "", apenasFixas = false) {
  const texto = normalizarTextoPesquisa(valorDigitado);
  const listaMoedas = obterListaMoedas(apenasFixas).filter(({ sigla }) => sigla !== moedaBloqueada);

  if (!texto) {
    return null;
  }

  const correspondenciaExata = listaMoedas.find(({ sigla, nome }) => {
    const descricao = normalizarTextoPesquisa(formatarDescricaoMoeda({ sigla, nome }));
    return (
      normalizarTextoPesquisa(sigla) === texto ||
      normalizarTextoPesquisa(nome) === texto ||
      descricao === texto
    );
  });

  if (correspondenciaExata) {
    return correspondenciaExata;
  }

  const moedasFiltradas = filtrarMoedas(listaMoedas, valorDigitado);
  return moedasFiltradas.length === 1 ? moedasFiltradas[0] : null;
}

function criarSugestoesMoeda({
  termoPesquisa = "",
  moedaBloqueada = "",
  apenasFixas = false,
  limite = 20
} = {}) {
  return filtrarMoedas(
    obterListaMoedas(apenasFixas).filter(({ sigla }) => sigla !== moedaBloqueada),
    termoPesquisa
  )
    .slice(0, limite)
    .map((moeda) => `<option value="${formatarDescricaoMoeda(moeda)}"></option>`)
    .join("");
}

function formatarValorMonetario(valor, moeda) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: moeda
  }).format(valor);
}

function atualizarInfoTooltip(conversao) {
  const tooltip = document.getElementById("tooltip-cotacao");

  if (!tooltip) {
    return;
  }

  if (!conversao) {
    tooltip.innerHTML = `
      <p class="font-semibold">Detalhes da cotacao</p>
      <p class="mt-1">Preencha os campos e clique em converter.</p>
      <p class="mt-1">Depois disso, os dados consumidos da API aparecerao aqui.</p>
    `;
    return;
  }

  const { cotacao } = conversao;

  tooltip.innerHTML = `
    <p class="font-semibold">${cotacao.par}</p>
    <p class="mt-1">Atualizado em: ${cotacao.atualizacao || "Nao informado"}</p>
    <p>Compra: ${formatarValorMonetario(cotacao.compra, cotacao.destino)}</p>
    <p>Venda: ${formatarValorMonetario(cotacao.venda, cotacao.destino)}</p>
    <p>Maximo: ${formatarValorMonetario(cotacao.maximo, cotacao.destino)}</p>
    <p>Minimo: ${formatarValorMonetario(cotacao.minimo, cotacao.destino)}</p>
    <p>Variacao: ${Number.isFinite(cotacao.variacao) ? cotacao.variacao.toFixed(4) : "0.0000"}</p>
    <p>Percentual: ${Number.isFinite(cotacao.percentualVariacao) ? cotacao.percentualVariacao.toFixed(2) : "0.00"}%</p>
  `;
}

async function carregarMoedasDisponiveis() {
  try {
    const moedasApi = await window.buscarMoedasDisponiveis?.();

    if (Array.isArray(moedasApi) && moedasApi.length) {
      estadoConversorMoedas.moedasDisponiveis = moedasApi;
      return;
    }
  } catch (error) {
    console.warn("Conversor_Moedas: usando lista fallback de moedas.", error);
  }

  estadoConversorMoedas.moedasDisponiveis = [...moedasFallback];
}

function obterCampoMoeda(campoId) {
  return document.getElementById(campoId);
}

function obterDatalistMoeda(campoId) {
  return document.getElementById(campoId === "moeda1" ? "lista-moedas1" : "lista-moedas2");
}

function obterMoedaSelecionada(campoId) {
  return estadoConversorMoedas.selecoes[campoId] || null;
}

function renderizarInputMoeda(campoId, moeda = null) {
  const input = obterCampoMoeda(campoId);

  if (!input) {
    return false;
  }

  input.value = moeda ? formatarDescricaoMoeda(moeda) : "";
  return true;
}

function aplicarMoedaSelecionada(campoId, moeda = null) {
  if (!moeda) {
    estadoConversorMoedas.selecoes[campoId] = null;
    return renderizarInputMoeda(campoId, null);
  }

  estadoConversorMoedas.selecoes[campoId] = moeda;
  return renderizarInputMoeda(campoId, moeda);
}

function atualizarSugestoesMoeda(campoId) {
  const input = obterCampoMoeda(campoId);
  const datalist = obterDatalistMoeda(campoId);
  const toggleFix = document.getElementById("toggle-fix-moeda");
  const campoOposto = campoId === "moeda1" ? "moeda2" : "moeda1";
  const moedaBloqueada = obterMoedaSelecionada(campoOposto)?.sigla || "";

  if (!input || !datalist) {
    return;
  }

  datalist.innerHTML = criarSugestoesMoeda({
    termoPesquisa: input.value,
    moedaBloqueada,
    apenasFixas: Boolean(toggleFix?.checked)
  });
}

function sincronizarCampoMoeda(campoId) {
  const input = obterCampoMoeda(campoId);
  const toggleFix = document.getElementById("toggle-fix-moeda");
  const campoOposto = campoId === "moeda1" ? "moeda2" : "moeda1";
  const moedaBloqueada = obterMoedaSelecionada(campoOposto)?.sigla || "";
  const moedaResolvida = resolverMoedaDigitada(
    input?.value || "",
    moedaBloqueada,
    Boolean(toggleFix?.checked)
  );

  estadoConversorMoedas.selecoes[campoId] = moedaResolvida;

  renderizarInputMoeda(campoId, moedaResolvida);

  atualizarSugestoesMoeda(campoId);
  return moedaResolvida;
}

function inicializarAutocompleteMoedas() {
  ["moeda1", "moeda2"].forEach((campoId) => {
    const input = obterCampoMoeda(campoId);

    if (!input) {
      return;
    }

    input.addEventListener("focus", () => {
      atualizarSugestoesMoeda(campoId);
    });

    input.addEventListener("input", () => {
      const valorSanitizado = sanitizarInputMoeda(input.value);

      if (input.value !== valorSanitizado) {
        input.value = valorSanitizado;
      }

      estadoConversorMoedas.selecoes[campoId] = null;
      atualizarSugestoesMoeda(campoId);
    });

    input.addEventListener("change", () => {
      sincronizarCampoMoeda(campoId);
    });

    input.addEventListener("blur", () => {
      sincronizarCampoMoeda(campoId);
    });
  });
}

async function converterMoeda(event) {
  if (event) {
    event.preventDefault();
  }

  const valorInput = document.getElementById("valor-moeda");
  const selectMoedaOrigem = document.getElementById("moeda1");
  const selectMoedaDestino = document.getElementById("moeda2");
  const resultado = document.getElementById("resultado-conversao");
  const cotacaoInfo = document.getElementById("cotacao-info");

  if (!valorInput || !selectMoedaOrigem || !selectMoedaDestino || !resultado || !cotacaoInfo) {
    return;
  }

  const valor = window.obterNumeroCampo?.(valorInput);
  const moedaOrigemSelecionada = sincronizarCampoMoeda("moeda1");
  const moedaDestinoSelecionada = sincronizarCampoMoeda("moeda2");
  const moedaDestino = moedaDestinoSelecionada?.sigla || "USD";

  resultado.textContent = "Consultando...";
  cotacaoInfo.textContent = "Buscando cotacao atual da API.";

  try {
    if (!moedaOrigemSelecionada || !moedaDestinoSelecionada) {
      throw new Error("Selecione moedas validas usando o autocomplete.");
    }

    const moedaOrigem = moedaOrigemSelecionada.sigla;
    const conversao = await window.executarConversaoMoeda({
      valor,
      moedaOrigem,
      moedaDestino
    });

    estadoConversorMoedas.ultimaConversao = conversao;
    resultado.textContent = formatarValorMonetario(conversao.valorConvertido, moedaDestino);
    cotacaoInfo.textContent = `1 ${conversao.cotacao.origem} = ${formatarValorMonetario(
      conversao.cotacao.taxa,
      moedaDestino
    )}${conversao.cotacao.atualizacao ? ` | Cotado em ${conversao.cotacao.atualizacao}` : ""}`;
    atualizarInfoTooltip(conversao);
  } catch (error) {
    estadoConversorMoedas.ultimaConversao = null;
    resultado.textContent = formatarValorMonetario(0, moedaDestino);
    cotacaoInfo.textContent = error.message;
    atualizarInfoTooltip(null);
  }
}

async function inicializarEventosConversor() {
  const form = document.getElementById("form-conversor-moedas");
  const botaoInverter = document.getElementById("inverter-moedas");
  const toggleFix = document.getElementById("toggle-fix-moeda");
  const resultado = document.getElementById("resultado-conversao");
  const cotacaoInfo = document.getElementById("cotacao-info");

  if (!form || !botaoInverter || !toggleFix || !resultado || !cotacaoInfo) {
    return;
  }

  resultado.textContent = "Carregando moedas...";
  cotacaoInfo.textContent = "Consultando a lista de moedas da API para autocomplete.";
  await carregarMoedasDisponiveis();
  inicializarAutocompleteMoedas();
  aplicarMoedaSelecionada("moeda1", resolverMoedaDigitada("BRL") || moedasFallback[0]);
  aplicarMoedaSelecionada("moeda2", resolverMoedaDigitada("USD", "BRL") || moedasFallback[1]);
  atualizarSugestoesMoeda("moeda1");
  atualizarSugestoesMoeda("moeda2");
  resultado.textContent = formatarValorMonetario(0, "USD");
  cotacaoInfo.textContent = "Preencha os campos e clique em converter.";
  atualizarInfoTooltip(null);

  botaoInverter.addEventListener("click", async () => {
    await window.inverterMoedasSelecionadas();
  });

  toggleFix.addEventListener("change", async () => {
    if (typeof window.aplicarModoFixMoeda === "function") {
      window.aplicarModoFixMoeda();
    }

    if (estadoConversorMoedas.ultimaConversao) {
      await converterMoeda();
    }
  });

  form.addEventListener("submit", converterMoeda);
}

async function renderizarConversorMoedas() {
  await window.carregarConteudoFerramenta({
    caminhoConteudo: "./componentes/Conversor_Moedas/ConversorMoedas.html",
    inicializar: inicializarEventosConversor,
    mensagemErro: "Nao foi possivel carregar o componente do conversor de moedas."
  });
}

window.aplicarMoedaSelecionada = aplicarMoedaSelecionada;
window.atualizarSugestoesMoeda = atualizarSugestoesMoeda;
window.obterMoedaSelecionada = obterMoedaSelecionada;
window.resolverMoedaDigitada = resolverMoedaDigitada;
window.sincronizarCampoMoeda = sincronizarCampoMoeda;
window.converterMoeda = converterMoeda;
window.renderizarConversorMoedas = renderizarConversorMoedas;
