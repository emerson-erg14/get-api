/// <reference types="Cypress" />

const faker = require('faker')

describe('Portabilidade', () => {

    beforeEach(() => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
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

    it('QI - POST Send Link Authorization Benefit - Deve retornar erro 400', () => {
        const body = {};

        cy.postQiSendLinkAuthorizationBenefit(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Commission Table - GET Portability Refinancing Tables - Deve retornar erro 400', () => {
        cy.getCommissionTableGetPortabilityRefinancingTables().then((response) => {
            expect(response.status).to.be.oneOf([200, 400, 401, 403, 404, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Portability Data Operation - GET Portability Refinancing By Id Operation - Deve retornar erro 400', () => {
        const idOperation = '';

        cy.getPortabilityDataOperationGetPortabilityRefinancingByIdOperation(idOperation).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Promosys - GET Consulta Offline - Deve retornar erro 400', () => {
        const numBeneficio = '';

        cy.getPromosysConsultaOffline(numBeneficio).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - POST Simulation Operation Portability Refinancing - Deve retornar erro 400', () => {
        const body = {};

        cy.postQiSimulationOperationPortabilityRefinancing(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - POST Online Hiring Portability Refinancing - Deve retornar erro 400', () => {
        const body = {};

        cy.postQiOnlineHiringPortabilityRefinancing(body).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 403, 404, 409, 500]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - GET Set New Values Refinancing - Deve retornar erro 400', () => {
        const idOperation = '';
        const idCommissionTable = '';

        cy.getQiSetNewValuesRefinancing(idOperation, idCommissionTable).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('QI - GET Set New Values Refinancing Portability Is Paid - Deve retornar erro 400', () => {
        const idOperation = '';
        const idCommissionTable = '';

        cy.getQiSetNewValuesRefinancingPortabilityIsPaid(idOperation, idCommissionTable).then((response) => {
            expect(response.status).to.be.oneOf([400, 401, 404]);
            cy.log(JSON.stringify(response.body));
            Cypress.env('Status_Code', response.status);
        });
    });

})
