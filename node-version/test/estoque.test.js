const { movimentarEstoque } = require("../estoque");

describe("Movimentação de estoque", () => {

  const mockDados = {
    estoque: [
      { codigo: 101, descricao: "Caneta", estoque: 100 }
    ]
  };

  test("Saída válida deve atualizar estoque", () => {
    const r = movimentarEstoque(101, -10, "Saída", mockDados);
    expect(r.estoqueFinal).toBe(90);
  });

  test("Produto inexistente retorna erro", () => {
    const r = movimentarEstoque(999, 5, "Teste", mockDados);
    expect(r.erro).toBe("Produto não encontrado.");
  });

  test("Não deve permitir estoque negativo", () => {
    const r = movimentarEstoque(101, -200, "Saída", mockDados);
    expect(r.erro).toBe("Estoque insuficiente.");
  });

});
