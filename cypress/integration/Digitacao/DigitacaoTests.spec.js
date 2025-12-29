/// <reference types="cypress" />

describe('Testes de API - Digitação', () => {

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

    it('Deve obter indicadores por parceiro com status A', () => {
        cy.getIndicatorsByPartner('A').then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Indicadores obtidos com sucesso');
        });
    });

    it('Deve obter tipos de operação por grupo e produtos', () => {
        const bodyJson = [1];
        
        cy.getAllByGroupAndProducts(bodyJson).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Tipos de operação obtidos com sucesso');
        });
    });

    it('Deve obter tabela de comissão por ID de operação', () => {
        const idOperation = 20;
        
        cy.getAllCommissionTableByIdOperation(idOperation).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Tabela de comissão obtida com sucesso');
        });
    });

    it('Deve obter bancos por ID de tipo de operação', () => {
        const idTypeOperation = 20;
        
        cy.getAllBanksByIdTypeOperation(idTypeOperation).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Bancos obtidos com sucesso');
        });
    });

    it('Deve obter registro por CPF e Corban', () => {
        const cpf = '10052133648';
        
        cy.getByCpfCorban(cpf).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Registro obtido com sucesso');
        });
    });

    it('Deve obter todos os bancos', () => {
        cy.getAllBanks().then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Lista de bancos obtida com sucesso');
        });
    });

    it('Deve verificar TAC elegível por CPF', () => {
        const cpf = '10052133648';
        
        cy.verifyTacElegible(cpf).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Verificação de TAC elegível realizada com sucesso');
        });
    });

});

