/// <reference types="Cypress" />

const faker = require('faker')


describe ('Buscar Agreement', ()=>{

    it('Agreement - Buscar todos os Agreements', () => {

        cy.getAllAgreements()
            .then((response) => {
                const firstItemId = response.body[0]
                expect(response.status).to.equal(200);
                expect(firstItemId.id).to.equal('28d45c0d-d857-4e10-abea-be81c6f2a6d1');
                cy.log(JSON.stringify(response.body));
            });
    });

    it('Agreement - Buscar todos os Agreements por Id', () => {
        const id = "28d45c0d-d857-4e10-abea-be81c6f2a6d1"

        cy.getAllAgreementsId(id)
            .then((response) => {
                expect(response.status).to.equal(200);
                expect(response.body.id).to.equal('28d45c0d-d857-4e10-abea-be81c6f2a6d1');
                cy.log(JSON.stringify(response.body));
            });
    });


})







 

