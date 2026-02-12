# ♿ React Accessibility & Validation Testing Example

Guia prático para implementação de **acessibilidade automatizada, validação tipada e testes confiáveis** em aplicações modernas utilizando o ecossistema React.

Este projeto demonstra como integrar **qualidade desde o início do desenvolvimento**, garantindo:

- Conformidade com WCAG
- Validação robusta de dados
- Cobertura automatizada no CI
- Prevenção de regressões em Pull Requests

## 🎯 Objetivo

Demonstrar como combinar:

- 🔍 Auditoria automatizada de acessibilidade com **axe-core**
- 🧠 Validação de formulários com **Zod**
- 🧪 Testes de UI com **Testing Library**
- 🧩 Testes isolados de domínio (schema validation)
- 🚀 Execução automatizada via **GitHub Actions**

O foco não é apenas testar — é estruturar qualidade como parte do fluxo de desenvolvimento.

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Finalidade |
|---|---|
| **Next.js 15+** | App Router |
| **Vitest** | Test runner rápido e moderno |
| **React Testing Library** | Testes baseados na experiência do usuário |
| **jest-axe** | Auditoria automatizada WCAG |
| **Zod** | Validação tipada e segura |
| **GitHub Actions** | Integração contínua |

## 🧪 Estratégia de Testes

O projeto possui **3 camadas de validação automatizada**:

### 1️⃣ Testes de Acessibilidade (axe-core)

Validação automática contra regras WCAG durante o pipeline.

| Regra | Problema | Solução |
|---|---|---|
| `button-name` 🔘 | Botão sem nome acessível | Uso de `aria-label` |
| `label` 🏷️ | Campo sem rótulo associado | Uso correto de `htmlFor` |
| `image-alt` 🖼️ | Imagem sem texto alternativo | Inclusão de `alt` descritivo |
| `color-contrast` 🎨 | Contraste insuficiente | Ajuste para mínimo 4.5:1 |

### 2️⃣ Validação de Formulário com Zod

O formulário utiliza um **schema tipado com Zod**, garantindo:

- Validação centralizada
- Tipagem automática com `z.infer`
- Separação entre domínio e UI
- Testabilidade isolada

**Validações aplicadas:**
- Nome: mínimo 3 caracteres
- Email: formato válido
- Mensagem: mínimo 10 caracteres

### 3️⃣ Testes de Sucesso e Falha

O formulário é testado simulando interação real do usuário:

- ✔️ Submissão inválida → exibe mensagens com `role="alert"`
- ✔️ Submissão válida → exibe mensagem de sucesso
- ✔️ Schema testado isoladamente (sem React)

## 🚀 Como Executar o Projeto

**Instalar dependências:**
```bash
npm install
# ou (recomendado para CI)
npm ci
```

**Executar testes em modo watch:**
```bash
npm test
```

**Executar testes com coverage:**
```bash
npm run test:run -- --coverage
```

## 🛡️ Integração Contínua (CI)

O projeto utiliza **GitHub Actions** para garantir qualidade automática em cada Pull Request (`.github/workflows/ci.yml`).

O pipeline executa:
- Instalação determinística com `npm ci`
- Testes automatizados
- Geração de coverage
- Bloqueio de PRs com falhas

**Garantias:**
- ❌ Violações de acessibilidade não avancem
- ❌ Regressões de validação não passem despercebidas
- ✅ Padrão de qualidade mantido

## 🧠 Conceitos Demonstrados

- Shift-left testing
- Validação como parte do domínio
- Acessibilidade como requisito funcional
- Testes orientados a comportamento
- CI como guardião de qualidade

## 📚 Referências

- [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [axe-core](https://github.com/dequelabs/axe-core)
- [Zod](https://zod.dev/)
- [Testing Library](https://testing-library.com/)
- [Vitest](https://vitest.dev/)
- [GitHub Actions](https://github.com/features/actions)

## 🏁 Resultado

**Acessibilidade + Validação + Testes + CI** em um fluxo moderno e sustentável de desenvolvimento frontend.