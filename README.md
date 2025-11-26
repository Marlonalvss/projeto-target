# 🚀 Desafio Técnico — Target Sistemas

Repositório para o desafio da vaga **Desenvolvedor(a) de Sistemas Jr. — Plantão**.

O projeto foi implementado em **duas versões independentes**:

- 🌐 **Versão Web** (HTML + CSS + JS)
- 🟢 **Versão Node.js** (console, com testes automatizados)

---

## ✨ Visão Geral

O desafio possui **3 módulos principais**:

1. 💰 **Cálculo de Comissão**
2. 📦 **Movimentação de Estoque**
3. 📈 **Cálculo de Juros** (2,5% ao dia)

O sistema permite executar tudo pela Web ou pelo Node.js, com **validações, modularização, organização e testes**.

---

## 📁 Estrutura do Projeto

```
PROJETO-TARGET/
│
├── index.html
├── README.md
│
├── css/
│   └── styles.css
│
├── js/
│   ├── dados.js        # Dados usados na versão Web
│   └── script.js       # Lógica Web
│
└── node-version/       # Versão Node.js + testes
  ├── comissao.js
  ├── estoque.js
  ├── juros.js
  ├── dados.js
  ├── index.js
  └── test/
    ├── comissao.test.js
    ├── estoque.test.js
    └── juros.test.js
```

---

## ✅ Funcionalidades

### 1. 💰 Cálculo de Comissão

- Entrada de dados simulada (array de vendas)
- **Regras:**
  - `< 100` → 0%
  - `100–499,99` → 1%
  - `>= 500` → 5%
- Soma e exibe comissão total por vendedor
- Disponível na Web e no Node.js

---

### 2. 📦 Movimentação de Estoque

- Permite entrada (+) e saída (-)
- **Validações:**
  - Código do produto
  - Valor numérico
  - Estoque insuficiente
  - Descrição obrigatória
- Cria um ID único por movimentação
- Gera JSON com resultado e saldo final
- Disponível na Web e no Node.js

**Testes verificam:**
- Saída válida
- Produto inexistente
- Impedimento de estoque negativo

---

### 3. 📈 Cálculo de Juros (2,5% ao dia)

- **Fórmula:**  
  `valor_final = valor * (1.025 ^ dias_em_atraso)`
- Datas normalizadas para meia-noite no horário local
- Corrigido problema do JavaScript com `YYYY-MM-DD` (UTC)
- **Testes cobrem:**
  - Sem atraso
  - 1 dia de atraso

---

## 🧪 Testes Automatizados (Jest)

- Testes completos na versão Node.js

**Como rodar os testes:**

```bash
cd node-version/
npm install
npm test
```

- Todos os módulos devem passar (PASS)
- Cobertura correta de regras e validações

---

## ▶️ Como Executar

### 🌐 Versão Web

- Basta abrir o arquivo `index.html`
- Nenhum servidor é necessário

Você poderá:
- Calcular comissão
- Movimentar estoque
- Calcular juros

---

### 🟢 Versão Node.js

Dentro da pasta `node-version/`:

- Executar o menu principal:
  ```bash
  node index.js
  ```
- Ou executar módulos isolados:
  ```bash
  node comissao.js
  node juros.js
  node estoque.js
  ```

---

## 🧠 Boas Práticas Implementadas

- Separação total de responsabilidades (dados, lógica e UI)
- Normalização de datas para evitar erros de timezone
- Código em ES6+ (arrow functions, modules, destructuring)
- Testes unitários completos com mocks
- Mensagens claras de erro
- Estrutura de pastas profissional

---

## 🛠 Tecnologias

- HTML5
- CSS3
- JavaScript ES6+
- Node.js
- IA - ChatGPT (Auxilio e dúvidas)
- Jest (testes automatizados)

---

## 👤 Autor

**Marlon Alves**  
Apaixonado por tecnologia, boas práticas e aprendizado contínuo.

