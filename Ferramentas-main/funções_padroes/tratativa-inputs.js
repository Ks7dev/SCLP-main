function obterElementoCampo(referencia) {
  if (typeof referencia === "string") {
    return document.getElementById(referencia);
  }

  return referencia || null;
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

window.obterValorCampo = obterValorCampo;
window.campoFoiPreenchido = campoFoiPreenchido;
window.obterNumeroCampo = obterNumeroCampo;
window.garantirValorSelect = garantirValorSelect;
