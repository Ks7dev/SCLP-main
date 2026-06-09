// --- Sistema de login ---
// Objetivo deste código é simular um processo de login, onde o usuário tenta acessar o sistema usando um nome de usuário e senha pré-cadastrados. Identifique se há erros na lógica de execução do código e corrija-os, se necessário.

// Os valores de usuário e senha cadastrados não devem ser alterados.

//Codigo original

/*
const usuarioCadastrado = "admin";
const senhaCadastrada = "1234";

let tentativaUsuario = "admin";
let tentativaSenha = "1234";

if ((tentativaUsuario = usuarioCadastrado && tentativaSenha == senhaCadastrada)) console.log("Login realizado com sucesso!");
else console.log("Senha incorreta!");
console.log("Tente novamente mais tarde.");

*/
//Codigo Corrigido

const usuarioCadastrado = "admin";
const senhaCadastrada = "1234";

let tentativaUsuario = "admin";
let tentativaSenha = "1234";    


if (tentativaUsuario === usuarioCadastrado && tentativaSenha === senhaCadastrada) { // Corrigido o operador de comparação para '===' para comparação total ao invez de parcial
  console.log("Login realizado com sucesso!");
} else {
  console.log("Senha incorreta!"); 
  console.log("Tente novamente mais tarde."); // Corrido a mensagem para estar no msm block do else, para que seja exibida apenas quando a senha estiver incorreta.
}

//update futuro: Adicionar um contador de tentativas para limitar o número de tentativas de login e implementar uma função para bloquear o acesso após um certo número de tentativas falhas.
//(fiquei com preguiça,kkkk)