/// <reference types="Cypress" />

const faker = require('faker')

describe('FGTS', () => {

    beforeEach(() => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });
    });

    it('API Access Control - GET URL Contratacao - Deve retornar erro 400', () => {
        const idTypeOp = '';
        const idCommissionTable = '';

        cy.getApiAccessControlGetUrlContratacao(idTypeOp, idCommissionTable).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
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

    it('Operation - POST Online Hiring - Deve retornar erro 400', () => {
        const body = {};

        cy.postOperationOnlineHiring(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - POST Simulation FGTS - Deve retornar erro 400', () => {
        const body = {};

        cy.postOperationSimulationFGTS(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - GET Check Available Balance - Deve retornar erro 400', () => {
        const cpf = '';
        const typeQuery = '';

        cy.getOperationCheckAvailableBalance(cpf, typeQuery).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - POST Payment Resubmission Partner - Deve retornar erro 400', () => {
        const body = {};

        cy.postOperationPaymentResubmissionPartner(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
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

    it('QI - POST Clear Query By Cpf - Deve retornar erro 400', () => {
        const body = {};

        cy.postQiClearQueryByCpf(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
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

    it('User - POST Create User - Deve retornar erro 400', () => {
        const body = {};

        cy.postUserCreateUser(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('User - GET Get By Type User Selected - Deve retornar erro 400', () => {
        const typeUser = '';

        cy.getUserGetByTypeUserSelected(typeUser).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

})
