const ferramentas = [
  {
    botaoId: "ConversorMoedas",
    caminhoConteudo: "./componentes/Conversor_Moedas/ConversorMoedas.html"
  },
  {
    botaoId: "CalculoIMC",
    caminhoConteudo: "./componentes/Calculador_IMC/CalculadorIMC.html"
  },
  {
    botaoId: "ConversorTemperatura",
    caminhoConteudo: "./componentes/Conversor_Temperatura/ConversorTemperatura.html"
  },
  {
    botaoId: "ConversorVelocidade",
    caminhoConteudo: "./componentes/Conversor_velocidade/ConversorVelocidade.html"
  },
  {
    botaoId: "ConversorMassa",
    caminhoConteudo: "./componentes/Conversor_Massa/ConversorMassa.html"
  },
  {
    botaoId: "RegraTres",
    caminhoConteudo: "./componentes/Regra_três/RegraTres.html"
  }
];

function atualizarBotaoAtivo(botaoSelecionadoId) {
  ferramentas.forEach(({ botaoId }) => {
    const botao = document.getElementById(botaoId);

    if (!botao) {
      return;
    }

    const estaAtivo = botaoId === botaoSelecionadoId;

    botao.classList.toggle("ring-2", estaAtivo);
    botao.classList.toggle("ring-offset-2", estaAtivo);
    botao.classList.toggle("ring-offset-white", estaAtivo);
    botao.classList.toggle("dark:ring-offset-slate-900", estaAtivo);
  });
}

async function renderizarFerramenta(botaoId, caminhoConteudo) {
  await window.carregarConteudoFerramenta({
    caminhoConteudo,
    mensagemErro: "Nao foi possivel carregar o componente selecionado."
  });

  atualizarBotaoAtivo(botaoId);
}

function inicializarFerramentas() {
  ferramentas.forEach(({ botaoId, caminhoConteudo }) => {
    const botao = document.getElementById(botaoId);

    if (!botao) {
      return;
    }

    botao.addEventListener("click", async () => {
      await renderizarFerramenta(botaoId, caminhoConteudo);
    });
  });

  const ferramentaInicial = ferramentas[0];

  if (ferramentaInicial) {
    renderizarFerramenta(ferramentaInicial.botaoId, ferramentaInicial.caminhoConteudo);
  }
}

document.addEventListener("DOMContentLoaded", inicializarFerramentas);
