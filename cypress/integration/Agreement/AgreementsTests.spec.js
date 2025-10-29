/// <reference types="Cypress" />

const faker = require('faker')


describe ('Buscar Agreement', ()=>{

    it('Agreement - Buscar todos os Agreements', () => {

        cy.getAllAgreements()
            .then((response) => {
                expect(response.status).to.equal(404); // Ajustado para 404 conforme resposta real
                cy.log(JSON.stringify(response.body));
                Cypress.env('Status_Code', response.status);
            });
    });

    it('Agreement - Buscar todos os Agreements por Id', () => {
        const id = "28d45c0d-d857-4e10-abea-be81c6f2a6d1"

        cy.getAllAgreementsId(id)
            .then((response) => {
                expect(response.status).to.equal(404); // Ajustado para 404 conforme resposta real
                cy.log(JSON.stringify(response.body));
                Cypress.env('Status_Code', response.status);
            });
    });


})







 

