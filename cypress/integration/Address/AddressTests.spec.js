/// <reference types="Cypress" />

const faker = require('faker')


describe ('Address', ()=>{


    it('Get Agreements - Deve retornar status de processamento', () => {
        cy.getAllAddress().then((response) => {

            expect(response.status).to.equal(200);

            cy.log('Resposta completa:', JSON.stringify(response, null, 2));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Post Agreements - Deve enviar lista de documentos', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = [
            "3239979",
            "3239978",
            "3239975"
        ];

        cy.postOperationSendDocumentsList(body).then((response) => {

            expect(response.status).to.equal(200, 'Status code deveria ser 200');
        });
    });

    it.skip('Get Agreements - Deve retornar Check Available Balance', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const cpf = '11533577633'
        const typeQuery = 2

        cy.getOperationCheckAvailableBalance(cpf, typeQuery).then((response) => {
            expect(response.status).to.equal(409);
            expect(response.body.StatusCode).to.equal(409);
            expect(response.body.Result).to.equal("Erro");

            cy.log('Resposta completa:', JSON.stringify(response.body, null, 2));
            Cypress.env('Status_Code', response.status);
        });
    });


    it('Post Agreements - Deve finalizar a operacao', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = {
            "ids": [
                "3239979",
                "3239978",
                "3239975"
            ]
        };

        cy.postFinalizationOperation(body).then((response) => {
            expect(response.status).to.equal(200, 'Status code deveria ser 200');
        });
    });

    it('Post Agreements - Deve retornar todos os beneficios registrados', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const registerId = '123'
        cy.postAllBenefitsByRegister(registerId).then((response) => {
            expect(response.status).to.equal(200);
            cy.log('Resposta completa:', JSON.stringify(response.body, null, 2));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Get Agreements - Deve retornar todos os beneficios pelo cpf', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const cpf = '08402808662'

        cy.getAllBenefitsByCpf(cpf).then((response) => {
            expect(response.status).to.equal(200);
            cy.log('Resposta completa:', JSON.stringify(response.body, null, 2));
            Cypress.env('Status_Code', response.status);
        });
    });

    it.skip('Post Agreements - Deve atualizar o processo', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = {
            data: {
                id: "057a4293-e876-4b0f-8662-495f67c3c4d9"
            }
        };

        cy.postUnicoCheckUpdateProcess(body).then((response) => {
            expect(response.body).to.deep.equal({
                StatusCode: 200
            });

            expect(response.body.StatusCode).to.equal(200);
            expect(response.body.Result).to.equal("Sucesso");
            expect(response.body.Message).to.equal("Processo atualizado!!!");
            expect(response.body.Erro).to.be.null;
            expect(response.body.Data).to.be.null;
            expect(response.body.TotalItems).to.equal(0);
            Cypress.env('Status_Code', response.status);
        });
    });


})







 

