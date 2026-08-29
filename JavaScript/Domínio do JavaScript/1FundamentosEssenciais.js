// Exercício 1: O Básico do Ternário
// Crie uma função chamada verificarEstoque(quantidade) que receba um número. Usando apenas o operador ternário, retorne a string "Em estoque" se a quantidade for maior que 0, e "Esgotado" se for 0.

function verificarEstoque(quantidade) {
  return quantidade > 0 ? "Em estoque" : "Esgotado";
}

const verificarEstoque = (quantidade) =>
  quantidade > 0 ? "Em estoque" : "Esgotado";

// Exercício 2: Fallback com ||
// Crie uma função obterApelido(usuario) que recebe um objeto (ex: { nome: "Roberto", apelido: "Beto" }). Retorne o apelido do usuário. Se ele não tiver um apelido, use o operador || para retornar o nome. Se não tiver nenhum dos dois, retorne "Desconhecido".

function obterApelido(usuario) {
  return usuario.apelido || usuario.nome || "Desconhecido";
}

const obterApelido = (usuario) =>
  usuario.apelido || usuario.nome || "Desconhecido";

// Exercício 3: Renderização Condicional com &&
// Crie uma função mostrarAlerta(mensagem, isErro). Usando o operador &&, faça a função retornar a string "[ALERTA DE ERRO]: " + mensagem apenas se isErro for verdadeiro. Se isErro for falso, a função deve simplesmente retornar false ou undefined (sem usar if/else).

function mostrarAlerta(mensagem, isErro) {
  return isErro && `[ALERTA DE ERRO]: ${mensagem}`;
}

const mostrarAlerta = (mensagem, isErro) =>
  isErro && `[ALERTA DE ERRO]: ${mensagem}`;

// Exercício 4: O problema do Zero (??)
// Crie uma função calcularDesconto(preco, descontoOpcional). O desconto é um número de 0 a 100. Se a pessoa não passar o descontoOpcional (ou seja, for undefined), o padrão é aplicar 10 de desconto. Cuidado: se a pessoa passar 0 de desconto, o desconto aplicado deve ser 0 e não 10. Retorne o preço final usando ??.

function calcularDesconto(preco, descontoOpcional) {
  const desconto = descontoOpcional ?? 10;
  return preco - desconto;
}

// Exercício 5: O Combo (Desafio)
// Crie uma função formatarUsuario(usuario) que recebe um objeto como { nome: "Ana", plano: "VIP", idade: 25 }.
// Retorne uma string no seguinte formato, usando apenas ternários e lógicos:
// "[Nome do usuário ou 'Anônimo'] - [Maior de idade ou Menor de idade] - [Acesso VIP liberado se plano for VIP, senão Acesso Normal]"

function formatarUsuario(usuario) {
  return `${usuario.nome || "Anônimo"} - ${usuario.idade >= 18 ? "Maior de idade" : "Menor de idade"} - ${usuario.plano === "VIP" ? "Acesso VIP liberado" : "Acesso Normal"}`;
}
