/// <reference types="cypress" />

describe('IN100 - Solicitações de Autorização', () => {
    beforeEach(() => {
        // Gera token antes de cada teste
        cy.loginDigitacao();
    });

    it('Deve fazer login e gerar token com sucesso', () => {
        cy.window().then((win) => {
            const token = Cypress.env('token') || win.localStorage.getItem('token');
            expect(token).to.not.be.null;
            expect(token).to.not.be.undefined;
            cy.log('Token gerado com sucesso');
        });
    });

    // Adicione mais testes aqui conforme necessário
});
