async function carregarConteudoFerramenta({
  caminhoConteudo,
  inicializar,
  seletorContainer = "#tool-container > section",
  mensagemErro = "Nao foi possivel carregar o conteudo solicitado."
}) {
  const container = document.querySelector(seletorContainer);

  if (!container) {
    return null;
  }

  const response = await fetch(caminhoConteudo);

  if (!response.ok) {
    throw new Error(mensagemErro);
  }

  const conteudoHtml = await response.text();

  container.innerHTML = conteudoHtml;

  if (typeof inicializar === "function") {
    inicializar();
  }

  return container;
}

window.carregarConteudoFerramenta = carregarConteudoFerramenta;
