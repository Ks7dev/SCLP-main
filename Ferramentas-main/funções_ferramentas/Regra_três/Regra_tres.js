function formatarNumeroRegraTres(valor) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4
  }).format(valor);
}

function obterModoRegraTres() {
  const toggle = document.getElementById("toggle-regra-composta");

  return toggle?.checked ? "composta" : "simples";
}

function obterElementosRegraTres() {
  return {
    tituloModo: document.getElementById("titulo-modo-regra-tres"),
    descricaoModo: document.getElementById("descricao-modo-regra-tres"),
    preview: document.getElementById("preview-regra-tres"),
    blocoSimples: document.getElementById("bloco-regra-simples"),
    blocoComposta: document.getElementById("bloco-regra-composta"),
    rotuloToggle: document.getElementById("rotulo-toggle-regra"),
    resultado: document.getElementById("resultado-regra-tres"),
    formula: document.getElementById("formula-regra-tres"),
    info: document.getElementById("info-regra-tres")
  };
}

function atualizarMensagemPadraoRegraTres(ehComposta) {
  const { resultado, formula, info } = obterElementosRegraTres();

  if (!resultado || !formula || !info) {
    return;
  }

  resultado.textContent = "0";
  formula.textContent = ehComposta
    ? "Preencha o resultado base e os fatores para descobrir x."
    : "Preencha os tres valores conhecidos para descobrir x.";
  info.textContent = ehComposta
    ? "Fatores diretos usam situacao 2 / situacao 1. Fatores inversos usam situacao 1 / situacao 2."
    : "Formula aplicada: x = (B x C) / A.";
}

function atualizarModoRegraTres() {
  const { tituloModo, descricaoModo, preview, blocoSimples, blocoComposta, rotuloToggle } =
    obterElementosRegraTres();
  const ehComposta = obterModoRegraTres() === "composta";

  if (!tituloModo || !descricaoModo || !preview || !blocoSimples || !blocoComposta || !rotuloToggle) {
    return;
  }

  tituloModo.textContent = ehComposta ? "Regra de Tres Composta" : "Regra de Tres Simples";
  descricaoModo.textContent = ehComposta
    ? "Relacione um resultado base com fatores diretos e inversos para encontrar o novo valor."
    : "Resolva proporcoes simples informando tres valores conhecidos para descobrir o quarto termo.";
  preview.textContent = ehComposta
    ? "Resultado novo = resultado base x ajustes diretos e inversos"
    : "A esta para B assim como C esta para x";
  rotuloToggle.textContent = ehComposta ? "Composta" : "Simples";

  blocoSimples.classList.toggle("hidden", ehComposta);
  blocoComposta.classList.toggle("hidden", !ehComposta);
  atualizarMensagemPadraoRegraTres(ehComposta);
}

function coletarFatoresRegraTresComposta() {
  return [
    {
      nome: "Fator 1",
      situacao1: window.obterNumeroCampo?.("fator-1-situacao-1"),
      situacao2: window.obterNumeroCampo?.("fator-1-situacao-2"),
      relacao: window.obterValorCampo?.("fator-1-relacao") || "direta"
    },
    {
      nome: "Fator 2",
      situacao1: window.obterNumeroCampo?.("fator-2-situacao-1"),
      situacao2: window.obterNumeroCampo?.("fator-2-situacao-2"),
      relacao: window.obterValorCampo?.("fator-2-relacao") || "direta"
    }
  ];
}

function renderizarErroRegraTres(mensagem, detalhe) {
  const { resultado, formula, info } = obterElementosRegraTres();

  if (!resultado || !formula || !info) {
    return;
  }

  resultado.textContent = "0";
  formula.textContent = mensagem;
  info.textContent = detalhe;
}

function calcularResultadoRegraTresSimples() {
  const inputA = document.getElementById("valor-a");
  const inputB = document.getElementById("valor-b");
  const inputC = document.getElementById("valor-c");
  const { resultado, formula, info } = obterElementosRegraTres();

  if (!inputA || !inputB || !inputC || !resultado || !formula || !info) {
    return;
  }

  const valorA = window.obterNumeroCampo?.(inputA);
  const valorB = window.obterNumeroCampo?.(inputB);
  const valorC = window.obterNumeroCampo?.(inputC);
  const validacao = window.validarRegraTresSimples?.(valorA, valorB, valorC);

  if (!validacao?.valido) {
    renderizarErroRegraTres(
      validacao?.mensagem || "Nao foi possivel validar a regra de tres simples.",
      validacao?.detalhe || "Revise os valores informados."
    );
    return;
  }

  const valorX = window.calcularRegraTresSimples(valorA, valorB, valorC);

  resultado.textContent = formatarNumeroRegraTres(valorX);
  formula.textContent = `x = (${formatarNumeroRegraTres(valorB)} x ${formatarNumeroRegraTres(
    valorC
  )}) / ${formatarNumeroRegraTres(valorA)}`;
  info.textContent = `${formatarNumeroRegraTres(valorA)} : ${formatarNumeroRegraTres(
    valorB
  )} = ${formatarNumeroRegraTres(valorC)} : ${formatarNumeroRegraTres(valorX)}`;
}

function calcularResultadoRegraTresComposta() {
  const valorBaseInput = document.getElementById("valor-base-composta");
  const { resultado, formula, info } = obterElementosRegraTres();

  if (!valorBaseInput || !resultado || !formula || !info) {
    return;
  }

  const valorBase = window.obterNumeroCampo?.(valorBaseInput);
  const fatores = coletarFatoresRegraTresComposta();
  const validacao = window.validarRegraTresComposta?.(valorBase, fatores);

  if (!validacao?.valido) {
    renderizarErroRegraTres(
      validacao?.mensagem || "Nao foi possivel validar a regra de tres composta.",
      validacao?.detalhe || "Revise os fatores informados."
    );
    return;
  }

  const valorX = window.calcularRegraTresComposta(valorBase, fatores);
  const ajustes = fatores.map(({ nome, situacao1, situacao2, relacao }) => {
    const numerador = relacao === "inversa" ? situacao1 : situacao2;
    const denominador = relacao === "inversa" ? situacao2 : situacao1;

    return `${nome}: ${formatarNumeroRegraTres(numerador)} / ${formatarNumeroRegraTres(denominador)}`;
  });

  resultado.textContent = formatarNumeroRegraTres(valorX);
  formula.textContent = `x = ${formatarNumeroRegraTres(valorBase)} x (${ajustes.join(") x (")})`;
  info.textContent = `Relacoes usadas: ${fatores
    .map(({ nome, relacao }) => `${nome.toLowerCase()} ${relacao}`)
    .join(" | ")}`;
}

function calcularResultadoRegraTres(event) {
  if (event) {
    event.preventDefault();
  }

  if (obterModoRegraTres() === "composta") {
    calcularResultadoRegraTresComposta();
    return;
  }

  calcularResultadoRegraTresSimples();
}

function inicializarEventosRegraTres() {
  const form = document.getElementById("form-regra-tres");
  const toggle = document.getElementById("toggle-regra-composta");
  const relacao1 = document.getElementById("fator-1-relacao");
  const relacao2 = document.getElementById("fator-2-relacao");

  if (!form || !toggle || !relacao1 || !relacao2) {
    return;
  }

  window.garantirValorSelect?.(relacao1, "direta");
  window.garantirValorSelect?.(relacao2, "direta");
  form.addEventListener("submit", calcularResultadoRegraTres);
  toggle.addEventListener("change", atualizarModoRegraTres);
  atualizarModoRegraTres();
}

async function renderizarRegraTres() {
  await window.carregarConteudoFerramenta({
    caminhoConteudo: "./componentes/Regra_três/RegraTres.html",
    inicializar: inicializarEventosRegraTres,
    mensagemErro: "Nao foi possivel carregar o componente da regra de tres."
  });
}

window.renderizarRegraTres = renderizarRegraTres;
