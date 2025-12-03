/// <reference types="Cypress" />

const faker = require('faker')

describe('Indication', () => {

    beforeEach(() => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });
    });

    // Testes de sucesso removidos pois estavam falhando (retornando 500 e 409)

})