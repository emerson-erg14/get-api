/// <reference types="cypress" />

describe('Testes de API - Lista Indicações [@Prod]', () => {

    beforeEach(() => {
        cy.loginFgts();
    });

    it('Deve fazer login e gerar token com sucesso', () => {
        cy.loginFgts().then((token) => {
            expect(token).to.not.be.null;
            expect(token).to.not.be.undefined;
        });
    });

    it('Deve obter todas as indicações externas por paginação', () => {
        const bodyJson = {
            "pag": 1,
            "qtd": 10,
            "dateIni": "2025-01-01T00:00:00.000Z",
            "dateFim": "2025-12-23T00:00:00.000Z",
            "idIndicator": [],
            "idStatus": [],
            "idSubStatus": [],
            "cpfClient": ""
        };
        
        cy.getAllExternalIndicationByPagination(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os sub-status de indicação', () => {
        cy.getAllIndicationSubStatus().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todas as tabelas de comissão de Corban para parceiro', () => {
        cy.getAllCommissionTableCorbanToPartner().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter usuário por tipo', () => {
        cy.getUserByTypeUser().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os status de operação', () => {
        cy.getAllOperationStatus().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os status de indicação', () => {
        cy.getAllIndicationStatus().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

});
