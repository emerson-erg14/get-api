/// <reference types="cypress" />

describe('Testes de API - Simulação Novo Port [@Prod] [@Hml]', () => {

    beforeEach(() => {
        const tag = Cypress.env('CYPRESS_TAG') || 'Prod';
        if (tag === 'Hml') {
            cy.loginInssHml();
        } else {
            cy.loginFgts();
        }
    });

    it('Deve fazer login e gerar token com sucesso', () => {
        cy.loginFgts().then((token) => {
            expect(token).to.not.be.null;
            expect(token).to.not.be.undefined;
        });
    });

    it('Deve listar tabelas de comissão INSS QI com ID 68', () => {
        const id = 68;
        
        cy.listTableComissionInssQi(id).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve listar tabelas de comissão INSS QI com ID 63', () => {
        const id = 63;
        
        cy.listTableComissionInssQi(id).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve simular por desembolso INSS Novo', () => {
        const idCommissionTable = 991;
        const bodyJson = {
            "ValorLiquido": 10000,
            "Prazo": 84,
            "ValorParcela": 0,
            "Taxa": 1.85,
            "Cpf": "25587765687",
            "DataNascimento": "1974-08-02",
            "NumeroBeneficio": "0",
            "DataDesembolso": "2026-01-21"
        };
        
        cy.simulateByDisbursementInssNovo(idCommissionTable, bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

});
