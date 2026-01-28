/// <reference types="cypress" />
const { getDefaultHeaders, getToken, getBaseUrl } = require('./headers');

// Comando para obter todas as indicações externas por paginação
Cypress.Commands.add('getAllExternalIndicationByPagination', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Indication/Get-All-External-By-Pagination`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para obter todos os sub-status de indicação
Cypress.Commands.add('getAllIndicationSubStatus', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/IndicationSubStatus/Get-All`,
            headers: headers
        });
    });
});

// Comando para obter usuário por tipo
Cypress.Commands.add('getUserByTypeUser', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/User/Get-By-Type-User`,
            headers: headers
        });
    });
});

// Comando para obter todos os status de indicação
Cypress.Commands.add('getAllIndicationStatus', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/IndicationStatus/Get-All`,
            headers: headers
        });
    });
});
