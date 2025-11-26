const { calcularJuros } = require("../juros");

describe("Cálculo de juros", () => {

  test("Sem atraso deve retornar valor original", () => {
    const hoje = new Date().toISOString().split("T")[0];

    const r = calcularJuros(100, hoje);

    expect(r.diasAtraso).toBe(0);
    expect(Number(r.valorFinal)).toBeCloseTo(100);
  });

  test("1 dia de atraso = 2.5%", () => {
    const ontem = new Date(Date.now() - 86400000)
      .toISOString()
      .split("T")[0];

    const r = calcularJuros(100, ontem);

    expect(r.diasAtraso).toBe(1);
    expect(Number(r.valorFinal)).toBeCloseTo(102.5);
  });

});
