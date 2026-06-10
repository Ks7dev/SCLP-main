function inicializarFerramentas() {
  const ferramentas = [
    {
      botaoId: "ConversorMoedas",
      renderizar: () => window.renderizarConversorMoedas?.()
    },
    {
      botaoId: "CalculoIMC",
      renderizar: () => window.renderizarCalculoIMC?.()
    },
    {
      botaoId: "ConversorTemperatura",
      renderizar: () => window.renderizarConversorTemperatura?.()
    },
    {
      botaoId: "ConversorVelocidade",
      renderizar: () => window.renderizarConversorVelocidade?.()
    },
    {
      botaoId: "ConversorMassa",
      renderizar: () => window.renderizarConversorMassa?.()
    },
    {
      botaoId: "RegraTres",
      renderizar: () => window.renderizarRegraTres?.()
    }
  ];

  ferramentas.forEach(({ botaoId, renderizar }) => {
    const botao = document.getElementById(botaoId);

    if (!botao || typeof renderizar !== "function") {
      return;
    }

    botao.addEventListener("click", renderizar);
  });

  window.renderizarConversorMoedas?.();
}

document.addEventListener("DOMContentLoaded", inicializarFerramentas);
