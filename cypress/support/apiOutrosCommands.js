/// <reference types="cypress" />
const { getDefaultHeaders, getToken, getBaseUrl } = require('./headers');

// Comando para atualizar ID UnicoCheck
Cypress.Commands.add('updateIdUnico', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const apiBaseUrl = getBaseUrl('api');
        const headers = getDefaultHeaders(token);
        
        // Ajusta Content-Type para application/json-patch+json conforme o curl
        headers['Content-Type'] = 'application/json-patch+json';
        
        return cy.api({
            method: 'POST',
            url: `${apiBaseUrl}/Api/V1/UnicoCheck/Update-Id-Unico`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para simular ofertas INSS Novo
Cypress.Commands.add('simulateOffersInssNovo', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/InssNovo/Simulate-Offers`,
            body: bodyJson,
            headers: headers
        });
    });
});
