function validarRegraTresSimples(valorA, valorB, valorC) {
  if (![valorA, valorB, valorC].every(Number.isFinite)) {
    return {
      valido: false,
      mensagem: "Preencha os tres valores conhecidos para descobrir x.",
      detalhe: "Formula aplicada: x = (B x C) / A."
    };
  }

  if (valorA === 0) {
    return {
      valido: false,
      mensagem: "O primeiro valor nao pode ser zero, pois ele representa o divisor da proporcao.",
      detalhe: "Ajuste o valor A para continuar."
    };
  }

  return {
    valido: true,
    mensagem: "",
    detalhe: ""
  };
}

function calcularRegraTresSimples(valorA, valorB, valorC) {
  const validacao = validarRegraTresSimples(valorA, valorB, valorC);

  if (!validacao.valido) {
    throw new Error(validacao.mensagem);
  }

  return (valorB * valorC) / valorA;
}

window.validarRegraTresSimples = validarRegraTresSimples;
window.calcularRegraTresSimples = calcularRegraTresSimples;
