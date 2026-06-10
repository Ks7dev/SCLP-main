const classificacoesIMC = {
  masculino: [
    {
      limite: 18.5,
      rotulo: "Abaixo do peso",
      descricao: "Seu IMC esta abaixo da faixa recomendada."
    },
    {
      limite: 24.9,
      rotulo: "Peso normal",
      descricao: "Seu IMC esta dentro da faixa considerada saudavel."
    },
    {
      limite: 29.9,
      rotulo: "Sobrepeso",
      descricao: "Seu IMC indica atencao com alimentacao e rotina."
    },
    {
      limite: Number.POSITIVE_INFINITY,
      rotulo: "Obesidade",
      descricao: "Seu IMC esta acima da faixa recomendada."
    }
  ],
  feminino: [
    {
      limite: 18.5,
      rotulo: "Abaixo do peso",
      descricao: "Seu IMC esta abaixo da faixa recomendada."
    },
    {
      limite: 23.9,
      rotulo: "Peso normal",
      descricao: "Seu IMC esta dentro da faixa considerada saudavel."
    },
    {
      limite: 28.9,
      rotulo: "Sobrepeso",
      descricao: "Seu IMC indica atencao com alimentacao e rotina."
    },
    {
      limite: Number.POSITIVE_INFINITY,
      rotulo: "Obesidade",
      descricao: "Seu IMC esta acima da faixa recomendada."
    }
  ]
};

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function obterFaixasIMC(genero) {
  return classificacoesIMC[genero] || classificacoesIMC.masculino;
}

function classificarIMC(imc, genero) {
  const faixas = obterFaixasIMC(genero);

  return faixas.find(({ limite }) => imc <= limite) || faixas[faixas.length - 1];
}

function formatarNumeroIMC(valor) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(valor);
}

function obterResumoFaixasIMC(genero) {
  if (genero === "feminino") {
    return "Faixas usadas: abaixo de 18,5, normal ate 23,9, sobrepeso ate 28,9 e obesidade acima disso.";
  }

  return "Faixas usadas: abaixo de 18,5, normal ate 24,9, sobrepeso ate 29,9 e obesidade acima disso.";
}

window.calcularIMC = calcularIMC;
window.classificarIMC = classificarIMC;
window.formatarNumeroIMC = formatarNumeroIMC;
window.obterResumoFaixasIMC = obterResumoFaixasIMC;

function atualizarResultadoIMC({ valor = "--", classificacao = "Aguardando dados", descricao, detalhe }) {
  const valorResultado = document.getElementById("resultado-imc");
  const classificacaoResultado = document.getElementById("classificacao-imc");
  const descricaoResultado = document.getElementById("descricao-imc");
  const detalheResultado = document.getElementById("detalhe-imc");

  if (!valorResultado || !classificacaoResultado || !descricaoResultado || !detalheResultado) {
    return;
  }

  valorResultado.textContent = valor;
  classificacaoResultado.textContent = classificacao;
  descricaoResultado.textContent = descricao;
  detalheResultado.textContent = detalhe;
}

function calcularEExibirIMC(event) {
  if (event) {
    event.preventDefault();
  }

  const pesoInput = document.getElementById("peso-imc");
  const alturaInput = document.getElementById("altura-imc");
  const generoInput = document.getElementById("genero-imc");

  if (!pesoInput || !alturaInput || !generoInput) {
    return;
  }

  const peso = window.obterNumeroCampo?.(pesoInput);
  const altura = window.obterNumeroCampo?.(alturaInput);
  const genero = window.obterValorCampo?.(generoInput);

  if (!Number.isFinite(peso) || peso <= 0 || !Number.isFinite(altura) || altura <= 0) {
    atualizarResultadoIMC({
      descricao: "Informe peso e altura validos para calcular o IMC.",
      detalhe: "Use peso em kg e altura em metros. Exemplo: 72 e 1,75."
    });
    return;
  }

  const imc = calcularIMC(peso, altura);
  const faixa = classificarIMC(imc, genero);

  atualizarResultadoIMC({
    valor: formatarNumeroIMC(imc),
    classificacao: faixa.rotulo,
    descricao: faixa.descricao,
    detalhe: `${obterResumoFaixasIMC(genero)} Formula: IMC = peso / altura^2.`
  });
}

function inicializarEventosCalculadoraIMC() {
  const form = document.getElementById("form-calculo-imc");
  const generoInput = document.getElementById("genero-imc");

  if (!form || !generoInput) {
    return;
  }

  window.garantirValorSelect?.(generoInput, "masculino");
  form.addEventListener("submit", calcularEExibirIMC);
}

async function renderizarCalculoIMC() {
  await window.carregarConteudoFerramenta({
    caminhoConteudo: "./componentes/Calculador_IMC/CalculadorIMC.html",
    inicializar: inicializarEventosCalculadoraIMC,
    mensagemErro: "Nao foi possivel carregar o componente da calculadora de IMC."
  });
}

window.renderizarCalculoIMC = renderizarCalculoIMC;
