const dados = require("./dados");
const readline = require("readline");

// Função atualizada para aceitar dados externos (mock) nos testes
function movimentarEstoque(codigo, quantidade, descricao, dadosExternos) {
  const base = dadosExternos || dados; // usa mock se enviado, senão usa dados.js

  const produto = base.estoque.find(p => p.codigo === codigo);

  if (!produto) {
    return { erro: "Produto não encontrado." };
  }

  // Impede estoque negativo
  if (produto.estoque + quantidade < 0) {
    return { erro: "Estoque insuficiente." }; // corrigido p/ bater com teste
  }

  const id = Math.floor(Math.random() * 100000);

  produto.estoque += quantidade;

  return {
    id,
    descricao,
    produto: produto.descricao,
    estoqueFinal: produto.estoque
  };
}

function executarEstoque() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log("\n► MOVIMENTAÇÃO DE ESTOQUE");

  console.log("\nProdutos disponíveis:");
  dados.estoque.forEach(item => {
    console.log(` - Código: ${item.codigo} | Produto: ${item.descricao} | Estoque: ${item.estoque}`);
  });
  console.log("\n--------------------------------------");

  rl.question("\rDigite o código do produto: ", codigoInput => {
    const codigo = Number(codigoInput);

    if (!codigo || isNaN(codigo)) {
      console.log("\n❌ Código inválido. Digite um número válido.");
      rl.close();
      return;
    }

    rl.question("Quantidade (+ entrada / - saída): ", qtdInput => {
      const quantidade = Number(qtdInput);

      if (isNaN(quantidade)) {
        console.log("\n❌ Quantidade inválida.");
        rl.close();
        return;
      }

      rl.question("Descrição da movimentação: ", descricao => {

        if (!descricao.trim()) {
          console.log("\n❌ A descrição não pode ficar vazia.");
          rl.close();
          return;
        }

        const resultado = movimentarEstoque(codigo, quantidade, descricao, dados);

        console.log("\n--- Resultado da Movimentação ---");

        if (resultado.erro) {
          console.log("❌ ERRO:", resultado.erro);
        } else {
          console.log(resultado);
        }

        rl.close();
      });
    });
  });
}

module.exports = { movimentarEstoque, executarEstoque };
