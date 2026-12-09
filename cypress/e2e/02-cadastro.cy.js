/// <reference types="cypress" />
// ============================================================
// PROJETO 2 — CADASTRO | QAZANDO Shop E-Commerce
// Gherkin: cypress/e2e/features/02-cadastro.feature
// URL: https://www.automationpratice.com.br/register
// ============================================================
import RegisterPage from '../pages/RegisterPage'

describe('Projeto 2 — Cadastro', () => {
  it('deve exibir o formulário de cadastro', () => {
    // Abre a página de cadastro
    RegisterPage.visitar()

    // Valida o título da tela
    cy.contains('Cadastre-se').should('be.visible')

    // Valida os 3 campos obrigatórios: Nome, E-mail e Senha
    cy.get('input[type="text"]').should('be.visible')
    cy.get('input[type="email"]').should('be.visible')
    cy.get('input[type="password"]').should('be.visible')

    // Valida o botão CADASTRAR
    cy.contains('button', 'CADASTRAR').should('be.visible')
  })

  it('não deve concluir o cadastro com campos vazios', () => {
    // Abre a página de cadastro
    RegisterPage.visitar()

    // Clica em CADASTRAR sem preencher nada
    RegisterPage.clicarCadastrar()

    // Continua na mesma página — o cadastro não foi concluído
    cy.url().should('include', '/register')
  })

  it('deve preencher o formulário com dados de teste', () => {
    // Abre a página de cadastro
    RegisterPage.visitar()

    // Gera um e-mail único com timestamp para não repetir cadastro
    const emailUnico = `teste-${Date.now()}@qazando.com`

    // Preenche Nome, E-mail e Senha com dados de teste
    RegisterPage.preencherNome('Samuel Teste')
    RegisterPage.preencherEmail(emailUnico)
    RegisterPage.preencherSenha('Teste123456')

    // Confere que os valores ficaram nos campos
    cy.get('input[type="text"]').should('have.value', 'Samuel Teste')
    cy.get('input[type="email"]').should('have.value', emailUnico)
  })

  it('deve ir para o login a partir do cadastro', () => {
    // Abre a página de cadastro
    RegisterPage.visitar()

    // Clica no link para quem já tem conta
    cy.contains('Já tem uma conta? Entrar').click()

    // Valida que chegou na página de login
    cy.url().should('include', '/login')
  })
})
