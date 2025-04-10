//<reference types="Cypress"/>


import loginPage from '../../support/pages/LoginPage.js';
import homePage from '../../support/pages/HomePage.js';
import cadastroPage from '../../support/pages/CadastroPage.js'

describe('BrCard', ()=>{


    beforeEach(() => {
        cy.visit(Cypress.config('url'));
    });
      

    it('Validacao do Titulo e Termos da BrCard', ()=>{
        //Parametros (Arrange)

        //Uso dos métodos das classes de Page (Acts)

        //Validacao (Assert)
        homePage.validarTituloHome();
        homePage.validarTermosHome();
    })
//te

    it.skip('RealizarLoginComIcorreto', ()=>{
        //Parametros (Arrange)
        var email = Cypress.config('email')
        var senha = '123'
        var expectedText = "Usuario ou senha incorreta"

        //Uso dos métodos das classes de Page (Acts)
        loginPage.preencherEmail(email)
        loginPage.preencherSenha(senha)
        loginPage.clicarLogar()

        //Validacao (Assert)
        loginPage.validarLoginIncorreto(expectedText);   
    })



})
