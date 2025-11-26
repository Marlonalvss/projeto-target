const { calcularComissao } = require("../comissao");

describe("Cálculo de comissão", () => {

  test("Valor abaixo de 100 deve gerar comissão 0", () => {
    expect(calcularComissao(50)).toBe(0);
  });

  test("Valor entre 100 e 500 deve gerar 1%", () => {
    expect(calcularComissao(200)).toBeCloseTo(2);
  });

  test("Valor acima de 500 deve gerar 5%", () => {
    expect(calcularComissao(1000)).toBeCloseTo(50);
  });

});
