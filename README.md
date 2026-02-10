# ♿ React Accessibility Testing Example

Guia prático para implementação de **testes de acessibilidade automatizados** em aplicações modernas utilizando o ecossistema **React**.

Este projeto demonstra como integrar a acessibilidade ao fluxo de desenvolvimento desde o início, garantindo conformidade com as diretrizes **WCAG** antes do código chegar em produção.

---

## 🎯 Objetivo

Demonstrar a integração do motor de auditoria **axe-core** ao fluxo de testes automatizados, permitindo:

- Detecção antecipada de falhas de acessibilidade
- Prevenção de regressões em Pull Requests
- Maior qualidade e inclusão no produto final

---

## 🛠️ Tecnologias Utilizadas

- **Next.js 15+** — App Router
- **Vitest** — Test runner ultrarrápido
- **jest-axe** — Integração do axe-core com testes automatizados
- **React Testing Library** — Testes focados na interação do usuário com o DOM

---

## 🧪 Acessibilidade na Prática — Guia de Correções

Durante o desenvolvimento, o `jest-axe` foi utilizado para identificar e corrigir violações comuns das diretrizes **WCAG**.

| Regra (axe-core) | Descrição | Solução Aplicada |
|------------------|----------|------------------|
| `button-name` 🔘 | Botão sem nome acessível para leitores de tela. | Adição de `aria-label` em botões de ícone. |
| `label` 🏷️ | Campo de formulário sem rótulo associado. | Uso de `htmlFor` e `id` para associação explícita. |
| `image-alt` 🖼️ | Imagem sem texto alternativo. | Inclusão do atributo `alt` descritivo. |
| `color-contrast` 🎨 | Contraste insuficiente entre texto e fundo. | Ajuste de cores para o mínimo recomendado (4.5:1). |

---

## 🚀 Como Executar o Projeto

### 1️⃣ Instalar dependências

```bash
npm install
````

### 2️⃣ Executar os testes em modo *watch*

```bash
npm test
```

### 3️⃣ Executar auditoria de acessibilidade (modo CI)

```bash
npm run test:run
```

---

## 🛡️ Integração Contínua (CI)

O projeto utiliza **GitHub Actions** para garantir que novas alterações não introduzam regressões de acessibilidade.

O workflow localizado em:

```
.github/workflows/ci.yml
```

executa automaticamente os testes de acessibilidade e **bloqueia Pull Requests** que apresentem violações detectadas pelo **axe-core**.

---

## 📚 Referências

* [WCAG 2.1](https://www.w3.org/WAI/standards-guidelines/wcag/)
* [axe-core](https://github.com/dequelabs/axe-core)
* [Testing Library](https://testing-library.com/)