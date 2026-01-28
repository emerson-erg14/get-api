/// <reference types="cypress" />

describe('Testes de API - AutoContratação [@Prod]', () => {

    beforeEach(() => {
        cy.loginFgts();
    });

    it('Deve fazer login e gerar token com sucesso', () => {
        cy.loginFgts().then((token) => {
            expect(token).to.not.be.null;
            expect(token).to.not.be.undefined;
        });
    });

    it('Deve obter tipos de operação por grupo e produtos', () => {
        const bodyJson = [1];
        
        cy.getAllByGroupAndProducts(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter tabela de comissão por ID de operação', () => {
        const idOperation = 20;
        
        cy.getAllCommissionTableByIdOperation(idOperation).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter bancos por ID de tipo de operação', () => {
        const idTypeOperation = 20;
        
        cy.getAllBanksByIdTypeOperation(idTypeOperation).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter URL de contratação', () => {
        cy.getUrlContratacao(20, 632).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

});
