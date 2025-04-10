/// <reference types="Cypress" />

const faker = require('faker')


describe ('Unico Check', ()=>{



    it('Post Unico Check - Deve enviar as analises', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const operationId = '2386575'

        cy.postSendAnalysis(operationId).then((response) => {

            expect(response.status).to.equal(500);
            console.log('Resposta completa:', response);
        });
    })

    it('Post Unico Check - Deve enviar um unico check', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const operationId = '2386575'

        cy.postSendUnicoCheck(operationId).then((response) => {

            expect(response.status).to.equal(500);
            console.log('Resposta completa:', response);
        });
    })

})

    it('Post Unico Check - Deve enviar unico check', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = {
            "message": {
                "subject": {
                    "code": "2105312",
                    "name": "GUILHERME HENRIQUE DA SILVA"
                }
            }
        };

        cy.postSendUnicoCheck(body).then((response) => {

            expect(response.status).to.equal(403);
            expect(response.body).to.deep.equal({
                StatusCode: 403,
                Result: "Erro",
                Message: "Usuário logado não tem permissão para acessar essa funcionalidade",
            });
        })

    })