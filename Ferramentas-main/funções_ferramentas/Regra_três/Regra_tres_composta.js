function validarRegraTresComposta(valorBase, fatores) {
  if (!Number.isFinite(valorBase)) {
    return {
      valido: false,
      mensagem: "Preencha o resultado base e os fatores para descobrir x.",
      detalhe: "Fatores diretos usam situacao 2 / situacao 1. Fatores inversos usam situacao 1 / situacao 2."
    };
  }

  if (!Array.isArray(fatores) || fatores.length === 0) {
    return {
      valido: false,
      mensagem: "Informe ao menos um fator para a regra de tres composta.",
      detalhe: "Cada fator precisa de duas situacoes e um tipo de relacao."
    };
  }

  const fatoresPreenchidos = fatores.every(({ situacao1, situacao2 }) =>
    [situacao1, situacao2].every(Number.isFinite)
  );

  if (!fatoresPreenchidos) {
    return {
      valido: false,
      mensagem: "Preencha o resultado base e os fatores para descobrir x.",
      detalhe: "Fatores diretos usam situacao 2 / situacao 1. Fatores inversos usam situacao 1 / situacao 2."
    };
  }

  const possuiZero = fatores.some(({ situacao1, situacao2 }) => situacao1 === 0 || situacao2 === 0);

  if (possuiZero) {
    return {
      valido: false,
      mensagem: "Nenhum fator pode ser zero na regra composta.",
      detalhe: "Revise os valores das duas situacoes antes de calcular."
    };
  }

  return {
    valido: true,
    mensagem: "",
    detalhe: ""
  };
}

function calcularRegraTresComposta(valorBase, fatores) {
  const validacao = validarRegraTresComposta(valorBase, fatores);

  if (!validacao.valido) {
    throw new Error(validacao.mensagem);
  }

  return fatores.reduce((acumulado, fator) => {
    const { situacao1, situacao2, relacao } = fator;
    const ajuste = relacao === "inversa" ? situacao1 / situacao2 : situacao2 / situacao1;

    return acumulado * ajuste;
  }, valorBase);
}

window.validarRegraTresComposta = validarRegraTresComposta;
window.calcularRegraTresComposta = calcularRegraTresComposta;
