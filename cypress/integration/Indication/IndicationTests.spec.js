/// <reference types="Cypress" />

const faker = require('faker')

describe('Indication', () => {

    beforeEach(() => {
        cy.generateTokenAsAdmin().then((token) => {
            Cypress.env('adminToken', token);
        });
    });

    it('Indication - Adicionar detalhe da indicação com sucesso', () => {
        const body = {
            id: 0,
            dataMovto: new Date().toISOString(),
            idIndicador: 0,
            idCliente: 0,
            idConsultor: 0,
            idTipoOperacao: 0,
            idStatus: 0,
            observacao: "Teste de adição de detalhe",
            valor: 0,
            idStatusPrincipal: 0,
            source: "string",
            medium: "string",
            campaing: "string",
            term: "string",
            content: "string",
            idUsuario: 0,
            operacao: "string",
            idClienteIndicador: 0,
            urlAutoContractCrypto: "string",
            files: [
                {
                    fileName: "teste.pdf",
                    base64: "string",
                    type: 0
                }
            ],
            observations: [
                {
                    id: 0,
                    idIndicacao: 0,
                    dataHora: new Date().toISOString(),
                    idUsuario: 0,
                    usuario: "string",
                    observacao: "Observação de teste",
                    idOperacao: 0
                }
            ]
        };

        cy.putIndicationAddDetail(body).then((response) => {
            expect(response.status).to.equal(200);
            cy.log('Resposta completa:', JSON.stringify(response.body, null, 2));
            Cypress.env('Status_Code', response.status);
        });
    });

    it('Indication - Atualizar detalhe da indicação com sucesso', () => {
        const body = {
            id: 0,
            valor: 0,
            idConsultor: 0,
            idClienteIndicador: 0,
            idTipoOperacao: 0,
            idStatusPrincipal: 0,
            idStatus: 0,
            idIndicador: 0,
            files: [
                {
                    fileName: "teste_atualizado.pdf",
                    base64: "string",
                    type: 0
                }
            ],
            observations: [
                {
                    id: 0,
                    idIndicacao: 0,
                    dataHora: new Date().toISOString(),
                    idUsuario: 0,
                    observacao: "Observação atualizada",
                    idOperacao: 0
                }
            ],
            deleteObservations: [
                {
                    id: 0,
                    idIndicacao: 0,
                    dataHora: new Date().toISOString(),
                    idUsuario: 0,
                    observacao: "Observação a deletar",
                    idOperacao: 0
                }
            ]
        };

        cy.putIndicationUpdateDetail(body).then((response) => {
            expect(response.status).to.equal(200);
            cy.log('Resposta completa:', JSON.stringify(response.body, null, 2));
            Cypress.env('Status_Code', response.status);
        });
    });

})