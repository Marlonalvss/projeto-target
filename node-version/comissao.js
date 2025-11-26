const dados = require("./dados");

function calcularComissao(valor) {
  if (valor < 100) return 0;
  if (valor < 500) return valor * 0.01;
  return valor * 0.05;
}

function executarComissao() {
  const totais = {};

  dados.vendas.forEach(venda => {
    let comissao = calcularComissao(venda.valor);

    if (!totais[venda.vendedor]) {
      totais[venda.vendedor] = 0;
    }

    totais[venda.vendedor] += comissao;
  });

  // Arredondando todos os valores de saída
  const totaisFormatados = {};

  Object.keys(totais).forEach(vendedor => {
    totaisFormatados[vendedor] = Number(totais[vendedor].toFixed(2));
  });

  console.log("► COMISSÃO POR VENDEDOR:");
  console.log(totaisFormatados);
}

module.exports = { calcularComissao, executarComissao };