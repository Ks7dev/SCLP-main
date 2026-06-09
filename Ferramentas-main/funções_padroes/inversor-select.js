async function inverterValoresSelect({
  selectOrigem,
  selectDestino,
  atualizarDestino,
  aoFinalizar
} = {}) {
  if (!selectOrigem || !selectDestino) {
    return false;
  }

  const valorOrigemAtual = selectOrigem.value;
  const valorDestinoAtual = selectDestino.value;

  selectOrigem.value = valorDestinoAtual;

  if (typeof atualizarDestino === "function") {
    atualizarDestino(valorOrigemAtual);
  }

  selectDestino.value = valorOrigemAtual;

  if (typeof aoFinalizar === "function") {
    await aoFinalizar();
  }

  return true;
}

window.inverterValoresSelect = inverterValoresSelect;
