/// <reference types="cypress" />

describe('Testes de API - Digitação Crédito Novo [@Prod]', () => {

    beforeEach(() => {
        cy.loginFgts();
    });

    it('Deve fazer login e gerar token com sucesso', () => {
        cy.loginFgts().then((token) => {
            expect(token).to.not.be.null;
            expect(token).to.not.be.undefined;
        });
    });

    it('Deve enviar link de autorização de crédito privado Celcoin', () => {
        const bodyJson = {
            "cpfFuncionario": "14249721671",
            "nomeAssinante": "EMERSON RODRIGUES GONCALVES",
            "emailAssinante": "emerson.qa@qa.com",
            "numeroAssinante": "31998402112",
            "cpfAssinante": "14249721671",
            "currentUrl": "https://nemesys.nossafintech.com.br"
        };
        
        cy.sendLinkAuthorizationPrivateCredit(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter consulta de relação de emprego Celcoin por ID de consultor', () => {
        cy.getConsultEmploymentRelationshipCelcoinByIdConsultor().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter consulta de relação de emprego QI por ID de consultor', () => {
        cy.getConsultEmploymentRelationshipQiByIdConsultor().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter tabela de comissão por ID de operação', () => {
        const idOperation = 96;
        
        cy.getAllCommissionTableByIdOperation(idOperation).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter registro por ID encriptado', () => {
        const idEncript = 'bThZZ3V5ZXFBN2c1elhtSnNDd3ZXdz09';
        
        cy.getRegisterByIdEncript(idEncript).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter bancos por ID de tipo de operação', () => {
        const idTypeOperation = 96;
        
        cy.getAllBanksByIdTypeOperation(idTypeOperation).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve consultar vínculos de trabalhador Celcoin', () => {
        const bodyJson = {
            "IdRegister": 8053372,
            "Ip": "45.6.130.27",
            "Latitude": -19.626891439770798,
            "Longitude": -44.04796943598317,
            "Dispositivo": "Desktop - Windows - Chrome",
            "FullUrl": "https://nemesys.nossafintech.com.br/private-credit/autorization?registerId=bThZZ3V5ZXFBN2c1elhtSnNDd3ZXdz09&source=celcoin"
        };
        
        cy.consultBondsWorkerCelcoin(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

});
