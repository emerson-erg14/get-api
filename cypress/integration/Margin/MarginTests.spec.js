/// <reference types="Cypress" />

const faker = require('faker')


describe ('Margin', ()=>{


    it('Margin - Buscar todos os Margins com Headers', () => {
        const queryParams = {
            agreementId: "28d45c0d-d857-4e10-abea-be81c6f2a6d1",
            registrationNumber: "48.672.821/0001-09",
            documentNumber: "14249721671",
            birthDate: "1999-11-14"
        };

        const headers = {
            Authorization: '1107E898-8931-41A6-B416-1C18F68DA065',
            'Content-Type': 'application/json',
        };

        cy.getAllMargins(queryParams, headers)
            .then((response) => {
                const responseBody = response.body.margins[0];

                expect(response.status).to.equal(200);
                expect(response.body.message).to.equal('Success')
                expect(responseBody.productId).to.equal('b7fa5c78-14db-4eb4-835c-15084292a085')
                expect(responseBody.productType).to.equal('ConsignedCreditCardPurchase')
                expect(responseBody.value).to.equal(30)
                cy.log(JSON.stringify(response.body));
                Cypress.env('Status_Code', response.status);
            });
    });

    it('Margin - Enviar Reserva', () => {

        const headers = {
            Authorization: '1107E898-8931-41A6-B416-1C18F68DA065',
            'Content-Type': 'application/json',
        };

        const body = {
            agreementId: '28d45c0d-d857-4e10-abea-be81c6f2a6d1',
            productType: 'ConsignedCreditCardWithdrawal',
            registrationNumber: '168',
            contractNumber: 'teste',
            contractValue: 6000,
            contractInstallmentValue: 500,
            installments: 12,
            lastInstallmentValue: 500,
            contractId: 'teste',
        };

        cy.postReserv(body, headers)
            .then((response) => {
                expect(response.status).to.equal(200);
                expect(response.body.message).to.equal('Consignor does not have a method to reserve margin');
                cy.log(JSON.stringify(response.body));
                Cypress.env('Status_Code', response.status);
            });
    });


    it('Margin - Deletar Reserva', () => {

        const headers = {
            Authorization: '1107E898-8931-41A6-B416-1C18F68DA065',
            'Content-Type': 'application/json',
        };

        const body = {
            agreementId: '28d45c0d-d857-4e10-abea-be81c6f2a6d1',
            productType: 'ConsignedCreditCardWithdrawal',
            registrationNumber: '168',
            contractNumber: 'teste',
            contractValue: 6000,
            contractInstallmentValue: 500,
            installments: 12,
            lastInstallmentValue: 500,
            contractId: 'teste',
        };

        cy.deleteReserv(body, headers)
            .then((response) => {
                expect(response.status).to.equal(500);
                expect(response.body).to.include('Product not found');
                cy.log(JSON.stringify(response.body));
                Cypress.env('Status_Code', response.status);
            });
    });

    afterEach(function () {
        const status = this.currentTest.state; // 'passed' | 'failed'
        const errorMessages = this.currentTest.err ? this.currentTest.err.message : null;
        const durationMs = this.currentTest.duration;
        const browser = 'API'; // fixo para testes de API
        const cypressVersion = Cypress.version;
        const runTimeStamp = new Date().toISOString();
        const branchName = Cypress.env('master') || 'master';
        const env = Cypress.env('homol') || 'homol';
        const retries = this.currentTest.retries() ? this.currentTest.retries().current : 0;
        const tags = this.currentTest.title.includes('smoke') ? 'smoke' : 'super simples regression';
        const statusCode = Cypress.env('Status_Code')?.toString() || '000';

        // Logando os valores para depuração
        console.log({
            testName: this.currentTest.title,
            suiteName: this.test.parent.title || 'Root Suite',
            status,
            errorMessages,
            durationMs,
            browser,
            cypressVersion,
            runTimeStamp,
            branchName,
            env,
            retries,
            tags,
            Status_Code: statusCode
        });

        // Envia para task do Node
        cy.task('insertTestResult', {
            testName: this.currentTest.title,
            suiteName: this.test.parent.title || 'Root Suite',
            status,
            errorMessages,
            durationMs,
            browser,
            cypressVersion,
            runTimeStamp,
            branchName,
            env,
            retries,
            tags,
            Status_Code: statusCode,
        });
    });

})







 

