function obterElementoCampo(referencia) {
  if (typeof referencia === "string") {
    return document.getElementById(referencia);
  }

  return referencia || null;
}

function obterElementosCampos(referencias = {}) {
  return Object.entries(referencias).reduce((elementos, [chave, referencia]) => {
    elementos[chave] = obterElementoCampo(referencia);
    return elementos;
  }, {});
}

function obterValorCampo(referencia) {
  const campo = obterElementoCampo(referencia);

  if (!campo || typeof campo.value !== "string") {
    return "";
  }

  return campo.value.trim();
}

function campoFoiPreenchido(referencia) {
  return obterValorCampo(referencia) !== "";
}

function obterNumeroCampo(referencia) {
  const valor = obterValorCampo(referencia);

  if (!valor) {
    return Number.NaN;
  }

  return Number(valor.replace(",", "."));
}

function obterOpcaoColecao(colecao = [], valor, chave = "sigla") {
  if (!Array.isArray(colecao)) {
    return null;
  }

  return colecao.find((item) => item?.[chave] === valor) || null;
}

function formatarNumeroPadrao(
  valor,
  {
    locale = "pt-BR",
    minimumFractionDigits = 0,
    maximumFractionDigits = 2
  } = {}
) {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits,
    maximumFractionDigits
  }).format(valor);
}

function garantirValorSelect(referencia, valorPreferido = "") {
  const select = obterElementoCampo(referencia);

  if (!select) {
    return "";
  }

  const valoresDisponiveis = Array.from(select.options)
    .map(({ value }) => value)
    .filter(Boolean);

  if (valorPreferido && valoresDisponiveis.includes(valorPreferido)) {
    select.value = valorPreferido;
    return select.value;
  }

  if (campoFoiPreenchido(select) && valoresDisponiveis.includes(select.value)) {
    return select.value;
  }

  select.value = valoresDisponiveis[0] || "";
  return select.value;
}

window.obterElementoCampo = obterElementoCampo;
window.obterValorCampo = obterValorCampo;
window.campoFoiPreenchido = campoFoiPreenchido;
window.obterNumeroCampo = obterNumeroCampo;
window.obterElementosCampos = obterElementosCampos;
window.obterOpcaoColecao = obterOpcaoColecao;
window.formatarNumeroPadrao = formatarNumeroPadrao;
window.garantirValorSelect = garantirValorSelect;
