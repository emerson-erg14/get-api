/// <reference types="cypress" />

describe('Testes de API - Outros [@Prod]', () => {

    beforeEach(() => {
        cy.loginFgts();
    });

    it('Deve fazer login e gerar token com sucesso', () => {
        cy.loginFgts().then((token) => {
            expect(token).to.not.be.null;
            expect(token).to.not.be.undefined;
        });
    });

    it('Deve atualizar ID UnicoCheck', () => {
        const bodyJson = {
            "state": "PROCESS_STATE_FINISHED",
            "processId": "d619f971-b74c-47cb-8515-93aecb0c2268",
            "flow": "iddocssign"
        };
        
        cy.updateIdUnico(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
            // Valida estrutura da resposta esperada
            if (response.body) {
                expect(response.body).to.have.property('StatusCode');
                expect(response.body).to.have.property('Result');
                expect(response.body).to.have.property('Message');
            }
        });
    });

    it('Deve simular ofertas INSS Novo', () => {
        const cpf = Cypress.env('TEST_CPF') || '00000000000';
        const birthDate = Cypress.env('TEST_BIRTH_DATE') || '1970-01-01';

        const bodyJson = {
            "Cpf": cpf,
            "BirthDate": birthDate,
            "Amount": null,
            "InstallmentAmount": 1000,
            "TermInMonths": "96",
            "IsComplementaryMargin": false,
            "TenantId": "teste",
            "CreatedBy": "teste"
        };
        
        cy.simulateOffersInssNovo(bodyJson).then((response) => {
            expect(response.status).to.eq(200);
        });
    });

});
