// --- Sistema de média de alunos ---
// O objetivo deste código é calcular a média de um aluno com base em suas notas e determinar se ele foi aprovado ou reprovado. Identifique os erros presentes no código e corrija-os para que o sistema funcione corretamente.


//Codigo original
/*
const nomeAluno = "Mariana";
const nota1 = 8;
const nota2 = 5;

function calcularMedia() {
  let media = (nota1 + nota2) / 2;
}

calcularMedia();

if (media >= 7) {
  status = "Aprovado";
} else {
  status = "Reprovado";
}

console.log("O aluno " + nomeAluno + " está: " + status);

*/
//Codigo corrigido

const nomeAluno = "Mariana";
const nota1 = 8;
const nota2 = 5;

function calcularMedia() {
  let media = (nota1 + nota2) / 2;
  return media; // Adiciona um retorno para a função calcularMedia
}

const media = calcularMedia(); // Armazena o valor retornado pela função calcularMedia

let valor_status; // Declara a variável status antes de usá-la e atribui um nome mais descritivo para evitar confusão com a palavra reservada "status".

if (media >= 7) {
  valor_status = "Aprovado";
} else {
  valor_status = "Reprovado";
}

console.log(`O aluno ${nomeAluno} está: ${valor_status}`); // Corrigido  para melhor exbição e manipulçao das variáveis.
