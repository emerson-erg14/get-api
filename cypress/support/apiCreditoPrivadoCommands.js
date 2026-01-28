/// <reference types="cypress" />
const { getDefaultHeaders, getToken, getBaseUrl } = require('./headers');

// Comando para enviar link de autorização de crédito privado Celcoin
Cypress.Commands.add('sendLinkAuthorizationPrivateCredit', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Celcoin/Send-Link-Authorization-Private-Credit`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para obter consulta de relação de emprego Celcoin por ID de consultor
Cypress.Commands.add('getConsultEmploymentRelationshipCelcoinByIdConsultor', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Celcoin/Get-Consult-Employment-Relationship-By-IdConsultor`,
            headers: headers
        });
    });
});

// Comando para obter consulta de relação de emprego QI por ID de consultor
Cypress.Commands.add('getConsultEmploymentRelationshipQiByIdConsultor', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Qi/Get-Consult-Employment-Relationship-By-IdConsultor`,
            headers: headers
        });
    });
});

// Comando para obter registro por ID encriptado
Cypress.Commands.add('getRegisterByIdEncript', (idEncript) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token, {
            xApiKey: '05a45e8e-82ef-436a-9ccc-61ee742868a3'
        });
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Register/Get-By-Id-Encript/${idEncript}`,
            headers: headers
        });
    });
});

// Comando para consultar vínculos de trabalhador Celcoin
Cypress.Commands.add('consultBondsWorkerCelcoin', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token, {
            xApiKey: '05a45e8e-82ef-436a-9ccc-61ee742868a3'
        });
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Celcoin/Consult-Bonds-Worker`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para inativar consulta de dados de trabalhador Celcoin
Cypress.Commands.add('inativeConsultDataWorkerCelcoin', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Celcoin/Inative-Consult-Data-Worker`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para inativar consulta de dados de trabalhador QI
Cypress.Commands.add('inativeConsultDataWorkerQi', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Qi/Inative-Consult-Data-Worker`,
            body: bodyJson,
            headers: headers
        });
    });
});
