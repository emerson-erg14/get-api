/// <reference types="Cypress" />

const faker = require('faker')


describe ('Qi', ()=>{


    it('Post Qi - Deve enviar simulacao', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = [
            {
                "due_date": "2025-08-01",
                "total_amount": "98.14"
            },
            {
                "due_date": "2026-08-01",
                "total_amount": "68.69"
            },
            {
                "due_date": "2027-08-01",
                "total_amount": "607.96"
            },
            {
                "due_date": "2028-08-01",
                "total_amount": "417.43"
            },
            {
                "due_date": "2029-08-01",
                "total_amount": "250,46"
            },
            {
                "due_date": "2030-08-01",
                "total_amount": "125.34"
            },
            {
                "due_date": "2031-08-01",
                "total_amount": "62.67"
            },
            {
                "due_date": "2032-08-01",
                "total_amount": "31.34"
            },
            {
                "due_date": "2033-08-01",
                "total_amount": "15.67"
            }
        ];

        cy.postSimulation(body).then((response) => {

            expect(response.status).to.equal(409);
            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
    })


    it('Delete Qi - Deve deletar unlock', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const operationId = '1188128'

        cy.deleteUnlock(operationId).then((response) => {

            expect(response.status).to.equal(401);
            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
    })

    it('Delete Qi - Deve cancelar operacao', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const operationId = '1188128'

        cy.deleteOperation(operationId).then((response) => {

            expect(response.status).to.equal(401);
            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
    })

    it('Post Qi - Deve enviar simulacao', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = {
            "encoded_body": "<string>"
        };

        cy.postQiWebHook(body).then((response) => {

            expect(response.status).to.equal(500);
            expect(response.body).to.deep.equal({
                StatusCode: 500,
                Result: "Erro",
                Message: "Token must consist of 3 delimited by dot parts. (Parameter 'token')",
                Erro: "Erro Interno, contate o administrador.",
                Data: null,
            });
            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
    })

    it('Post Qi - Deve enviar contrato inss', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const operationId = '2386755'

        cy.postQiSendContractInss(operationId).then((response) => {

            expect(response.status).to.equal(404);
            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
    })

    it('Post Qi - Deve enviar simulacao operacao inss debito', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = {
            "valorLiquido": "10.000",
            "prazo": "96",
            "valorParcela": "95.50",
            "taxa": "1.80",
            "DataNascimento": "date",
            "Genero": "string",
            "Entrante": "bool",
            "InicioBeneficio": "datetime",
            "NumeroBeneficio": "string",
            "Cpf": "string"
        };

        cy.postQiSimulationOperationInssDebt(body).then((response) => {

            expect(response.status).to.equal(500);

            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
    })

    it('Delete Qi - Deve cancelar operacao inss', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const operationId = '1767986'

        cy.deleteCancelOperationInss(operationId).then((response) => {

            expect(response.status).to.equal(404);
            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
    })

})

    it('Delete Qi - Deve cancelar operacao inss permanente', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const idOperation = '1767986'

        cy.deleteCancelOperationInssPermanently(idOperation).then((response) => {

            expect(response.status).to.equal(404);
            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
    })


    it('Post Qi - Deve enviar consulta beneficio', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = {
            "benefitCpf": "66727823030",
            "benefitName": "SAMUEL GARGANE RAMOS",
            "benefitPhone": "31993770539",
            "signedName": "SAMUEL GARGANE RAMOS",
            "signedEmail": "samuel.gargane96@hotmail.com",
            "signedPhone": "31998469479",
            "signedCpf": "28242133026",
            "latitude": 19.12345,
            "longitude": -99.54321,
            "registerId": 4970498,
            "ipAddress": "192.168.1.1",
            "dateTime": "2025-01-31T09:39:10.000Z",
            "dataUser": {
                "sessionId": "123",
                "dateTime": "2025-01-31T09:39:10.000Z",
                "ipAddress": "192.168.0.1",
                "fingerprint": {
                    "fingerprint_id": "abc123",
                    "lat": "19.12345",
                    "long": "-99.54321",
                    "name": "Samsung Galaxy",
                    "model": "S23 Ultra",
                    "localHashValue": "a1b2c3d4"
                }
            },
            "isResponsible": true
        };

        cy.postAddConsultBenefit(body).then((response) => {

            expect(response.status).to.equal(500);

            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
    })

    it('Post Qi - Deve enviar consulta beneficio', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = {
            "benefitCpf": "66727823030",
            "benefitName": "SAMUEL GARGANE RAMOS",
            "benefitPhone": "31993770539",
            "signedName": "SAMUEL GARGANE RAMOS",
            "signedEmail": "samuel.gargane96@hotmail.com",
            "signedPhone": "31998469479",
            "signedCpf": "28242133026",
            "latitude": 19.12345,
            "longitude": -99.54321,
            "registerId": 4970498,
            "ipAddress": "192.168.1.1",
            "dateTime": "2025-01-31T09:39:10.000Z",
            "dataUser": {
                "sessionId": "123",
                "dateTime": "2025-01-31T09:39:10.000Z",
                "ipAddress": "192.168.0.1",
                "fingerprint": {
                    "fingerprint_id": "abc123",
                    "lat": "19.12345",
                    "long": "-99.54321",
                    "name": "Samsung Galaxy",
                    "model": "S23 Ultra",
                    "localHashValue": "a1b2c3d4"
                }
            },
            "isResponsible": true
        };

        cy.postAddConsultBenefit(body).then((response) => {

            expect(response.status).to.equal(500);

            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
    })

    it('Post Qi - Deve enviar a portabilidade', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = {
            "BenefitNumber": 123456,
            "UfBenefit": "SP",
            "MonthlyInterestRate": 1.25,
            "NumberOfInstallments": 48,
            "IspbOriginContract": "12345678",
            "NumberOriginContract": "987654321",
            "InstallmentValue": 1500,
            "LastDueBalance": 7500.50,
            "BenefitType": 1,
            "Change": 200.75,
            "IssueAmount": 10000.00,
            "InstallmentNumberOriginContract": 36,
            "OpenedInstallmentNumberOriginContract": 12,
            "OverdueInstallmentNumberOriginContract": 2
        };

        cy.postOnlineHiringPortability(body).then((response) => {

            expect(response.status).to.equal(401);

            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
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
