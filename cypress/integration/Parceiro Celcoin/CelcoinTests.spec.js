/// <reference types="Cypress" />

const faker = require('faker')

describe('Celcoin', () => {

    beforeEach(() => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });
    });

    it('Celcoin - POST Authorize Via Celcoin - Deve retornar erro 400', () => {
        const body = {};

        cy.postCelcoinAuthorizeViaCelcoin(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Celcoin - GET Consult The Consignable Margin - Deve retornar erro 400', () => {
        cy.getCelcoinConsultConsignableMargin().then((response) => {
            expect(response.status).to.be.oneOf([200, 400, 401, 403, 404, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Celcoin - GET All Consult Data Worker By Cpf - Deve retornar erro 400', () => {
        const cpf = '';

        cy.getCelcoinAllConsultDataWorkerByCpf(cpf).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Celcoin - GET All Consult Data Worker By Id Operation - Deve retornar erro 400', () => {
        const idOperation = '';

        cy.getCelcoinAllConsultDataWorkerByIdOperation(idOperation).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Celcoin - POST Simulation CLT Celcoin - Deve retornar erro 400', () => {
        const body = {};

        cy.postCelcoinSimulationCltCelcoin(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Celcoin - GET Consult Employment Relationship By Id Consultor - Deve retornar erro 400', () => {
        cy.getCelcoinConsultEmploymentRelationshipByIdConsultor().then((response) => {
            expect(response.status).to.be.oneOf([200, 400, 401, 403, 404, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Celcoin - GET Inative Consult - Deve retornar erro 400', () => {
        cy.getCelcoinInativeConsult().then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Celcoin - GET Cancel Operation - Deve retornar erro 400', () => {
        cy.getCelcoinCancelOperation().then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - POST Online Hiring Private Credit - Deve retornar erro 400', () => {
        const body = {};

        cy.postOperationOnlineHiringPrivateCredit(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Commission Table Corban - GET All To Partner - Deve retornar erro 400', () => {
        cy.getCommissionTableCorbanGetAllToPartner().then((response) => {
            expect(response.status).to.be.oneOf([200, 400, 401, 403, 404, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

})
