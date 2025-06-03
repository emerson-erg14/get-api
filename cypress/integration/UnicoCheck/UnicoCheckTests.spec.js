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
            Cypress.env('Status_Code', response.status);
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
            Cypress.env('Status_Code', response.status);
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

            expect(response.status).to.equal(500);
            Cypress.env('Status_Code', response.status);
        })

    })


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

