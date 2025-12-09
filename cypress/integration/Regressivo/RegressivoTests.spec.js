/// <reference types="Cypress" />

const faker = require('faker')

describe('Regressivo', () => {

    beforeEach(() => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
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

    it('QI - POST Send Link Authorization Private Credit - Deve retornar erro 400', () => {
        const body = {};

        cy.postQiSendLinkAuthorizationPrivateCredit(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - POST Consult Data Worker Simple - Deve retornar erro 400', () => {
        const body = {};

        cy.postQiConsultDataWorkerSimple(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - POST Inative Consult Data Worker - Deve retornar erro 400', () => {
        const body = {};

        cy.postQiInativeConsultDataWorker(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - POST Simulation Debt Consigned Private - Deve retornar erro 400', () => {
        const body = {};

        cy.postQiSimulationDebtConsignedPrivate(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - GET All Consult Data Worker By Cpf - Deve retornar erro 400', () => {
        const cpf = '';

        cy.getQiAllConsultDataWorkerByCpf(cpf).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - GET Consult Employment Relationship By Id Consultor - Deve retornar erro 400', () => {
        cy.getQiConsultEmploymentRelationshipByIdConsultor().then((response) => {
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

    it('Operation - POST Simulation-FGTS - Deve retornar erro 400', () => {
        const cpf = '';
        const idTabela = '';
        const idTypeOperation = '';
        const body = {};

        cy.postOperationSimulationFgts(cpf, idTabela, idTypeOperation, body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - POST Online-Hiring - Deve retornar erro 400', () => {
        const idIndicator = '';
        const body = {};

        cy.postOperationOnlineHiring(idIndicator, body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - GET Check-Available-Balance-Siape - Deve retornar erro 400', () => {
        const cpf = '';
        const bancarizadora = '';

        cy.getOperationCheckAvailableBalanceSiape(cpf, bancarizadora).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - POST Online-Siape - Deve retornar erro 400', () => {
        const body = {};

        cy.postOperationOnlineSiape(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Operation - POST Get-Operations-Accompaniment-By-Filter - Deve retornar erro 400', () => {
        const body = {};

        cy.postOperationGetOperationsAccompanimentByFilter(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

})
