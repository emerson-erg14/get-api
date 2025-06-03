/// <reference types="Cypress" />

const faker = require('faker')


describe ('J17', ()=>{


    it('Post J17 - Deve enviar web hook', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = {
            "operation_id": "cee40429-4088-4a1b-a066-bca371b25832",
            "situation_type": "string",
            "reservation_status": "string"
        };

        cy.postWebHook(body).then((response) => {

            expect(response.status).to.equal(400);
            console.log('Resposta completa:', response);
            Cypress.env('Status_Code', response.status);
        });
    })



    it('Post J17 - Deve enviar simulacao web hook', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const body = {
            "data": {
                "limit": 10,
                "dataSaldo": "2025-01-22",
                "componentes": [
                    {
                        "codigo": "TED",
                        "valorFinal": 1.2,
                        "valorInicial": 1.2,
                        "tipo": "VALOR_PRESENTE"
                    },
                    {
                        "codigo": "IOFADICIONAL",
                        "valorFinal": 0.38,
                        "valorInicial": 0.38,
                        "tipo": "PERCENTUAL"
                    },
                    {
                        "codigo": "IOFAMORTIZACAO",
                        "valorFinal": 0.0082,
                        "valorInicial": 0.0082,
                        "tipo": "PERCENTUAL"
                    },
                    {
                        "codigo": "CUSTOCCB",
                        "valorFinal": 0.0001,
                        "valorInicial": 0.0001,
                        "tipo": "PERCENTUAL"
                    },
                    {
                        "codigo": "TAXAJUROS",
                        "valorFinal": 1.79,
                        "valorInicial": 1.79,
                        "tipo": "PERCENTUAL"
                    },
                    {
                        "codigo": "TAC",
                        "tipo": "PERCENTUAL",
                        "valor": 0
                    }
                ],
                "horarioCorte": "23:59:00",
                "existeSaldoDesconsiderado": false,
                "cpf": "08389302632",
                "id": "8543a111-50ca-47ce-b6ab-23976b9588e1",
                "valorMaximoEmprestimo": 21.48,
                "dataMinimaSimulacao": "2025-01-22",
                "periodos": [
                    {
                        "valorAntecipar": 10.74,
                        "valor": 10.74,
                        "dataVencimento": "2025-10-01"
                    },
                    {
                        "valorAntecipar": 5.37,
                        "valor": 5.37,
                        "dataVencimento": "2026-10-01"
                    },
                    {
                        "valorAntecipar": 2.69,
                        "valor": 2.69,
                        "dataVencimento": "2027-10-01"
                    },
                    {
                        "valorAntecipar": 1.34,
                        "valor": 1.34,
                        "dataVencimento": "2028-10-01"
                    },
                    {
                        "valorAntecipar": 0.67,
                        "valor": 0.67,
                        "dataVencimento": "2029-10-01"
                    },
                    {
                        "valorAntecipar": 0.34,
                        "valor": 0.34,
                        "dataVencimento": "2030-10-01"
                    },
                    {
                        "valorAntecipar": 0.17,
                        "valor": 0.17,
                        "dataVencimento": "2031-10-01"
                    },
                    {
                        "valorAntecipar": 0.08,
                        "valor": 0.08,
                        "dataVencimento": "2032-10-01"
                    },
                    {
                        "valorAntecipar": 0.04,
                        "valor": 0.04,
                        "dataVencimento": "2033-10-01"
                    },
                    {
                        "valorAntecipar": 0.02,
                        "valor": 0.02,
                        "dataVencimento": "2034-10-01"
                    },
                    {
                        "valorAntecipar": 0.01,
                        "valor": 0.01,
                        "dataVencimento": "2035-10-01"
                    },
                    {
                        "valorAntecipar": 0.01,
                        "valor": 0.01,
                        "dataVencimento": "2036-10-01"
                    }
                ],
                "quantidadePedidos": 0
            },
            "message": "Saques localizados com sucesso!"
        };

        cy.postSimulationWebHook(body).then((response) => {

            expect(response.status).to.equal(409);
            Cypress.env('Status_Code', response.status);
    })

})

    it('Post J17 - Deve enviar Operacao Payment', () => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });

        const idOperation = '1'

        const body = {
            "id": 2656148,
            "registerId": 0,
            "bankId": 0,
            "typeAccount": "string",
            "bankCode": "string",
            "agency": "string",
            "digAgency": "string",
            "account": "string",
            "digAccount": "string",
            "pixKey": "string",
            "isDefault": true,
            "keyTransfeera": "string",
            "valida": true,
            "irregular": true,
            "dataCriacaoConta": "2025-02-18T19:25:20.581Z",
            "reapresentacaoPag": true,
            "bank": {
                "id": 0,
                "description": "string",
                "bankCode": "string",
                "permissionC6": true,
                "permissionQi": true,
                "recurrence": true,
                "restrictistAgencies": "string",
                "ispb": "string"
            }
        };

        cy.postOperationPayment(body,idOperation).then((response) => {
            expect(response.status).to.equal(401);
            Cypress.env('Status_Code', response.status);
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


    })

})