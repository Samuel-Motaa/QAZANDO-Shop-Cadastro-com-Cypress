// Page Object da tela de Cadastro — /register
class RegisterPage {
  // Abre a página de cadastro
  visitar() {
    cy.visit('/register')
  }

  // Preenche o campo Nome
  preencherNome(nome) {
    cy.get('input[type="text"]').first().type(nome)
  }

  // Preenche o campo E-mail
  preencherEmail(email) {
    cy.get('input[type="email"]').first().type(email)
  }

  // Preenche o campo Senha
  preencherSenha(senha) {
    cy.get('input[type="password"]').first().type(senha)
  }

  // Clica no botão CADASTRAR
  clicarCadastrar() {
    cy.contains('button', 'CADASTRAR').click()
  }
}

export default new RegisterPage()
