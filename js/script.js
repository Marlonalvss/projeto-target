// 1. CÁLCULO DE COMISSÃO
function calcularComissao(valor) {
  if (valor < 100) return 0;
  if (valor < 500) return valor * 0.01;
  return valor * 0.05;
}

function executarComissao() {
  const vendas = window.dadosVendas.vendas;
  const totais = {};

  vendas.forEach(venda => {
    const comissao = calcularComissao(venda.valor);

    if (!totais[venda.vendedor]) {
      totais[venda.vendedor] = 0;
    }

    totais[venda.vendedor] += comissao;
  });

  // Arredondar valores
  Object.keys(totais).forEach(vendedor => {
    totais[vendedor] = Number(totais[vendedor].toFixed(2));
  });

  document.getElementById("resultadoComissao").textContent = JSON.stringify(totais, null, 4);
}


// 2. MOVIMENTAÇÃO DE ESTOQUE

function movimentarEstoque(codigo, quantidade, descricaoMov) {
    const produtos = window.dadosEstoque.estoque;
    const produto = produtos.find(p => p.codigoProduto === codigo);

    if (!produto) {
        return "Produto não encontrado!";
    }

    const id = Math.floor(Math.random() * 100000);
    produto.estoque += quantidade;

    return {
        id,
        descricao: descricaoMov,
        produto: produto.descricaoProduto,
        estoqueFinal: produto.estoque
    };
}

function executarMovimentacao() {
    const codigo = Number(document.getElementById("codigo").value);
    const quantidade = Number(document.getElementById("quantidade").value);
    const descricaoMov = document.getElementById("descricaoMov").value;

    const resultado = movimentarEstoque(codigo, quantidade, descricaoMov);

    document.getElementById("resultadoEstoque").textContent = JSON.stringify(resultado, null, 4);
}


// 3. CÁLCULO DE JUROS
function toLocalMidnight(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

// Juros compostos
function calcularJurosCompostos(valor, dataVencimento) {
  if (!valor || isNaN(valor)) throw new Error("Valor inválido");
  if (!dataVencimento) throw new Error("Data de vencimento inválida");

  const hoje = toLocalMidnight(new Date());
  const vencimento = toLocalMidnight(new Date(dataVencimento));

  let diasAtraso = Math.floor((hoje - vencimento) / (1000 * 60 * 60 * 24));
  if (diasAtraso < 0) diasAtraso = 0;

  const valorFinal = valor * Math.pow(1 + 0.025, diasAtraso); // 2.5% ao dia compostos

  return {
    tipo: "composto",
    diasAtraso,
    valorFinal: Number(valorFinal.toFixed(2))
  };
}
function executarJuros() {
  const valor = Number(document.getElementById("valorJuros").value);
  const vencimento = document.getElementById("vencimento").value;

  if (!valor || isNaN(valor)) {
    document.getElementById("resultadoJuros").textContent = "Informe um valor válido.";
    return;
  }
  if (!vencimento) {
    document.getElementById("resultadoJuros").textContent = "Informe a data de vencimento.";
    return;
  }

  const resultado = calcularJurosCompostos(valor, vencimento);

  document.getElementById("resultadoJuros").textContent = JSON.stringify(resultado, null, 4);
}

// BOTÕES E EVENTOS
document.getElementById("btnComissao").addEventListener("click", executarComissao);
document.getElementById("btnMovimentar").addEventListener("click", executarMovimentacao);
document.getElementById("btnJuros").addEventListener("click", executarJuros);