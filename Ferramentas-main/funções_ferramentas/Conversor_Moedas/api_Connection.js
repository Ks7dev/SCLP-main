const API_MOEDAS_BASE_URL = "https://economia.awesomeapi.com.br/json/last";
const API_MOEDAS_DISPONIVEIS_URL = "https://economia.awesomeapi.com.br/xml/available/uniq";

function normalizarNomeMoeda(nomeMoeda = "") {
  return nomeMoeda
    .replace(/\s+/g, " ")
    .replace(/\s*\/\s*/g, "/")
    .trim();
}

async function buscarMoedasDisponiveis() {
  const response = await fetch(API_MOEDAS_DISPONIVEIS_URL);

  if (!response.ok) {
    throw new Error("Nao foi possivel consultar a lista de moedas agora.");
  }

  const xmlTexto = await response.text();
  const xml = new DOMParser().parseFromString(xmlTexto, "application/xml");
  const erroXml = xml.querySelector("parsererror");

  if (erroXml) {
    throw new Error("A resposta da lista de moedas nao pode ser interpretada.");
  }

  const moedas = Array.from(xml.documentElement.children)
    .map((node) => ({
      sigla: node.tagName?.trim().toUpperCase(),
      nome: normalizarNomeMoeda(node.textContent || "")
    }))
    .filter(({ sigla, nome }) => /^[A-Z]{2,10}$/.test(sigla) && nome)
    .sort((moedaA, moedaB) => moedaA.sigla.localeCompare(moedaB.sigla, "pt-BR"));

  if (!moedas.length) {
    throw new Error("Nenhuma moeda disponivel foi encontrada.");
  }

  return moedas;
}

async function buscarCotacaoMoeda(moedaOrigem, moedaDestino) {
  const parMoedas = `${moedaOrigem}-${moedaDestino}`;
  const response = await fetch(`${API_MOEDAS_BASE_URL}/${parMoedas}`);

  if (!response.ok) {
    throw new Error("Desculpa o governo federal nao liberou verba para a consulta, pague o leao");
  }

  const dados = await response.json();
  const chaveResposta = `${moedaOrigem}${moedaDestino}`;
  const cotacao = dados[chaveResposta];

  if (!cotacao || !cotacao.bid) {
    throw new Error("Desculpa o governo federal nao liberou verba para a consulta, pague o leao");
  }

  const cotacaoJson = {
    origem: moedaOrigem,
    destino: moedaDestino,
    taxa: Number(cotacao.bid),
    compra: Number(cotacao.bid),
    venda: Number(cotacao.ask),
    maximo: Number(cotacao.high),
    minimo: Number(cotacao.low),
    variacao: Number(cotacao.varBid),
    percentualVariacao: Number(cotacao.pctChange),
    nomeOrigem: cotacao.name?.split("/")?.[0]?.trim() || moedaOrigem,
    nomeDestino: cotacao.name?.split("/")?.[1]?.trim() || moedaDestino,
    atualizacao: cotacao.create_date || "",
    timestamp: cotacao.timestamp || "",
    par: cotacao.code && cotacao.codein ? `${cotacao.code}-${cotacao.codein}` : parMoedas
  };

  return cotacaoJson;
}

window.buscarMoedasDisponiveis = buscarMoedasDisponiveis;
window.buscarCotacaoMoeda = buscarCotacaoMoeda;
