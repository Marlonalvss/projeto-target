const executarComissao = require("./comissao");
const executarJuros = require("./juros");
const executarEstoque = require("./estoque");

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n=============================");
console.log(" SISTEMA DE TESTES TARGET ");
console.log("=============================\n");

console.log("Escolha uma opção:");
console.log("1 - Calcular Comissão");
console.log("2 - Calcular Juros");
console.log("3 - Movimentar Estoque");
console.log("4 - Sair\n");

rl.question("Digite o número da opção: ", opt => {
  switch (opt) {
    case "1":
      executarComissao();
      break;
    case "2":
      executarJuros();
      break;
    case "3":
      executarEstoque(); // <<--- AGORA ELE ENTRA NA VERSÃO INTERATIVA
      break;
    case "4":
      console.log("Saindo...");
      break;
    default:
      console.log("Opção inválida.");
  }

  // Só fecha o menu se NÃO for o estoque (porque estoque já fecha sozinho)
  if (opt !== "3") rl.close();
});
