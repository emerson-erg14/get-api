/**************-- Mapeamento --********************/
const el = {
  emailField: '#exampleInputEmail1',
  senhaField:'#inputPassword',
  logarButton: '#enter',
  mensagemErroLoginEsperada: '.toast-title',
}
/*****************-- Ações --***********************/
class LoginPage {
  preencherEmail(email){
      cy.get(el.emailField).type(email)
  }

  preencherSenha(senha){
      cy.get(el.senhaField).type(senha)
  }

  clicarLogar(){
      cy.get(el.logarButton).click({ force: true })
      cy.wait(5000)
  }

  validarLoginIncorreto(texto){
      cy.get(el.mensagemErroLoginEsperada).should('contain', texto)
  }

}
export default new LoginPage()

