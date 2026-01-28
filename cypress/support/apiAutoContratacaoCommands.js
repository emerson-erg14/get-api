/// <reference types="cypress" />
const { getDefaultHeaders, getToken, getBaseUrl } = require('./headers');

// Comando para obter URL de contratação
Cypress.Commands.add('getUrlContratacao', (idTypeOperation, idBank) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/APIAccessControl/Get-URL-Contratacao/${idTypeOperation}/${idBank}`,
            headers: headers
        });
    });
});
