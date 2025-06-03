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
                Cypress.env('Status_Code', response.status);
            });
    });

    it('Agreement - Buscar todos os Agreements por Id', () => {
        const id = "28d45c0d-d857-4e10-abea-be81c6f2a6d1"

        cy.getAllAgreementsId(id)
            .then((response) => {
                expect(response.status).to.equal(200);
                expect(response.body.id).to.equal('28d45c0d-d857-4e10-abea-be81c6f2a6d1');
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







 

