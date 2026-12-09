# language: pt
Funcionalidade: Cadastro — QAZANDO Shop
  Como novo usuário
  Quero criar uma conta
  Para comprar na loja

  Cenário: Exibir o formulário de cadastro
    Dado que estou na página de cadastro
    Quando a página carrega
    Então devo ver os campos Nome, E-mail e Senha
    E devo ver o botão CADASTRAR

  Cenário: Validar campos obrigatórios vazios
    Dado que estou na página de cadastro
    Quando clico em CADASTRAR sem preencher os campos
    Então o cadastro não deve ser concluído
    E devo ver a validação dos campos obrigatórios

  Cenário: Ir para o login a partir do cadastro
    Dado que estou na página de cadastro
    Quando clico em Já tem uma conta? Entrar
    Então devo ser levado para a página de login
