function toLocalMidnight(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function calcularJuros(valor, dataVencimento) {
  // Evita interpretação UTC (corrige o bug dos 1 ou 2 dias a mais)
  const dataLocal = dataVencimento.replace(/-/g, "/");

  const hoje = toLocalMidnight(new Date());
  const vencimento = toLocalMidnight(new Date(dataLocal));

  let diasAtraso = Math.floor((hoje - vencimento) / (1000 * 60 * 60 * 24));

  if (diasAtraso < 0) diasAtraso = 0;

  const valorFinal = valor * Math.pow(0.025 + 1, diasAtraso);

  return {
    diasAtraso,
    valorFinal: Number(valorFinal.toFixed(2))
  };
}

function executarJuros() {
  const resultado = calcularJuros(100, "2025/11/10"); // usa o formato local já corrigido

  console.log("\n► JUROS (2.5% ao dia):");
  console.log(resultado);
}

module.exports = { calcularJuros, executarJuros };
