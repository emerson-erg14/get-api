/// <reference types="Cypress" />

const faker = require('faker')


describe ('Address', ()=>{


    it('Get Agreements - Deve retornar status de processamento', () => {
        cy.getAllAddress().then((response) => {

            expect(response.status).to.equal(200);
            expect(response.body).to.have.all.keys(
                'StatusCode',
                'Result',
                'Message',
                'Erro',
                'Data',
                'TotalItems'
            );

            cy.log('Resposta completa:', JSON.stringify(response, null, 2));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Post Agreements - Deve enviar lista de documentos', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = [10];
        cy.postOperationSendDocumentsList(body).then((response) => {

            expect(response.status).to.equal(200, 'Status code deveria ser 200');
            expect(response.body).to.have.property('Success');
            expect(response.body).to.have.property('Error');
            expect(response.body.Success).to.be.an('array');
            expect(response.body.Error).to.be.an('array');
            expect(response.body.Error).to.be.empty;
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Get Agreements - Deve retornar Check Available Balance', () => {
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
            ids: [10]
        };

        cy.postFinalizationOperation(body).then((response) => {
            expect(response.status).to.equal(200, 'Status code deveria ser 200');
            expect(response.body).to.be.an('array');
            expect(response.body).to.deep.equal([10]);
            expect(response.body).to.include(10);
            expect(response.body).to.have.lengthOf(1);
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Post Agreements - Deve retornar todos os beneficios registrados', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const registerId = '08402808662'
        cy.postAllBenefitsByRegister(registerId).then((response) => {
            expect(response.status).to.equal(200);
            expect(response.body).to.be.an('array');
            expect(response.body).to.be.empty;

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
            expect(response.body).to.be.an('array');
            expect(response.body).to.be.empty;
            cy.log('Resposta completa:', JSON.stringify(response.body, null, 2));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Post Agreements - Deve atualizar o processo', () => {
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
                StatusCode: 200,
                Result: "Sucesso",
                Message: "Processo atualizado!!!",
                Erro: null,
                Data: null,
                TotalItems: 0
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







 

