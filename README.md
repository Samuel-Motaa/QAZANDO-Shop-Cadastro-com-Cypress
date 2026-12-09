# QAZANDO Shop — Automação de Cadastro com Cypress

Automação E2E da tela de cadastro do QAZANDO Shop com Cypress. Valida o formulário com Nome, E-mail e Senha, a validação de campos obrigatórios vazios, o preenchimento com e-mail único gerado por timestamp e a navegação para o login. Cenários em Gherkin e Page Object.

Site: https://www.automationpratice.com.br/register

## Cenários (Gherkin)

Ver `cypress/e2e/features/02-cadastro.feature`

- Exibir o formulário de cadastro
- Validar campos obrigatórios vazios
- Ir para o login a partir do cadastro

## Como rodar

```bash
npm install
npx cypress open
# ou
npx cypress run --spec "cypress/e2e/02-cadastro.cy.js"
```

## Estrutura

```
.
├── cypress.config.js
├── package.json
└── cypress/
    ├── e2e/
    │   ├── 02-cadastro.cy.js
    │   └── features/
    │       └── 02-cadastro.feature
    ├── pages/
    │   └── RegisterPage.js
    └── support/
        ├── commands.js
        └── e2e.js
```

## Tecnologias

- Cypress 13+
- JavaScript
- Page Object + Gherkin
