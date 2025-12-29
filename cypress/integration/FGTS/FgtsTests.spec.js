/// <reference types="cypress" />

describe('Testes de API - FGTS', () => {

    // Gera o token antes de cada teste
    beforeEach(() => {
        cy.loginDigitacao();
    });

    it('Deve fazer login e gerar token com sucesso', () => {
        cy.loginDigitacao().then((token) => {
            expect(token).to.not.be.null;
            expect(token).to.not.be.undefined;
            cy.log('Token gerado com sucesso');
            cy.log(`Token para usar no Postman: ${token}`);
        });
    });

    it('Deve obter todos os tipos de operação por grupo e produtos', () => {
        cy.getAllOperationTypesByGroupAndProducts().then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Tipos de operação obtidos com sucesso');
        });
    });

    it('Deve obter todas as configurações de simulação', () => {
        cy.getAllConfigurationSimulation().then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Configurações de simulação obtidas com sucesso');
        });
    });

    it('Deve verificar saldo disponível por CPF', () => {
        const cpf = '25587765687';
        const typeQuery = 1;
        
        cy.checkAvailableBalance(cpf, typeQuery).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Saldo disponível verificado com sucesso');
        });
    });

    it('Deve obter lista de consultas ativas por registro', () => {
        const rowIni = 1;
        const rowFim = 10;
        const internalQuery = 0;
        
        cy.getListQueryActiveByRegister(rowIni, rowFim, internalQuery).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Lista de consultas ativas obtida com sucesso');
        });
    });

});

