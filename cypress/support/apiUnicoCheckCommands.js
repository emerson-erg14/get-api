/// <reference types="Cypress" />


Cypress.Commands.add('postSendAnalysis', (operationId) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/UnicoCheck/Send-Analysis/'+operationId,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postSendUnicoCheck', (operationId) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/UnicoCheck/Send-Unico-Check/'+operationId,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});


