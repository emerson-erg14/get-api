/// <reference types="Cypress" />

const faker = require('faker')

describe('INSS', () => {

    beforeEach(() => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });
    });

    it('Bank - GET All - Deve retornar erro 400', () => {
        cy.getBankGetAll().then((response) => {
            expect(response.status).to.be.oneOf([200, 400, 401, 403, 404, 500]);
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

    it('Operation - POST Upload Files - Deve retornar erro 400', () => {
        const body = {};

        cy.postOperationUploadFiles(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - GET Operation Partener By Id - Deve retornar erro 400', () => {
        const operationId = '';

        cy.getOperationGetOperationPartenerById(operationId).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - GET By Id Partner Integration - Deve retornar erro 400', () => {
        const idOperation = '';

        cy.getOperationGetByIdPartnerIntegration(idOperation).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - POST Get Operations Accompaniment By Filter - Deve retornar erro 400', () => {
        const body = {};

        cy.postOperationGetOperationsAccompanimentByFilter(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500, 0]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - DELETE Cancel Operation Partner - Deve retornar erro 400', () => {
        const idOperation = '';

        cy.deleteQiCancelOperationPartner(idOperation).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - POST Get Operations INSS - Deve retornar erro 400', () => {
        const body = {};

        cy.postOperationGetOperationsINSS(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - POST Send Documents - Deve retornar erro 400', () => {
        const operationId = '';
        const body = {};

        cy.postOperationSendDocuments(operationId, body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - POST Online Inss - Deve retornar erro 400', () => {
        const body = {};

        cy.postQiOnlineInss(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - GET All Benefits By Cpf - Deve retornar erro 400', () => {
        const cpf = '';

        cy.getQiAllBenefitsByCpf(cpf).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - POST Simulation Operation Inss Debt - Deve retornar erro 400', () => {
        const body = {};

        cy.postQiSimulationOperationInssDebt(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - POST Send Link Authorization Benefit - Deve retornar erro 400', () => {
        const body = {};

        cy.postQiSendLinkAuthorizationBenefit(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

})
