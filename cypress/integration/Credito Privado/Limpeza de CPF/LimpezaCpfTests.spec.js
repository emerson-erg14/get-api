/// <reference types="cypress" />

describe('Testes de API - Limpeza de CPF [@Prod]', () => {

    beforeEach(() => {
        cy.loginFgts();
    });

    it('Deve fazer login e gerar token com sucesso', () => {
        cy.loginFgts().then((token) => {
            expect(token).to.not.be.null;
            expect(token).to.not.be.undefined;
        });
    });

    it('Deve inativar consulta de dados de trabalhador Celcoin', () => {
        const bodyJson = {
            "document_number": "13829711689"
        };
        
        cy.inativeConsultDataWorkerCelcoin(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve inativar consulta de dados de trabalhador QI', () => {
        const bodyJson = {
            "document_number": "13829711689"
        };
        
        cy.inativeConsultDataWorkerQi(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

});
