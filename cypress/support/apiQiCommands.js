/// <reference types="Cypress" />


Cypress.Commands.add('postSimulation', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Qi/Simulation',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('deleteUnlock', (operationId, headers) => {
    cy.api({
        method: 'DELETE',
        url: '/Api/V1/Qi/Unlock/'+operationId,
        headers: headers,
        failOnStatusCode: false
    });
});

Cypress.Commands.add('deleteOperation', (operationId, headers) => {
    cy.api({
        method: 'DELETE',
        url: '/Api/V1/Qi/Cancel-Operation',
        qs: { operationId },
        headers: headers,
        failOnStatusCode: false
    });
});


Cypress.Commands.add('postQiWebHook', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Qi/WebHook',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});


Cypress.Commands.add('postQiSendContractInss', (operationId) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Qi/Send-Contract-Inss',
        qs: { operationId },
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postQiSimulationOperationInssDebt', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Qi/Simulation-Operation-Inss-Debt',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});


Cypress.Commands.add('deleteCancelOperationInss', (operationId, headers) => {
    cy.api({
        method: 'DELETE',
        url: '/Api/V1/Qi/Cancel-Operation-Inss/'+operationId,
        headers: headers,
        failOnStatusCode: false
    });
});

Cypress.Commands.add('deleteCancelOperationInssPermanently', (idOperation, headers) => {
    cy.api({
        method: 'DELETE',
        url: '/Api/V1/Qi/Cancel-Operation-Inss-Permanently/'+idOperation,
        headers: headers,
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postAddConsultBenefit', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Qi/Add-Consult-Benefit',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postOnlineHiringPortability', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Qi/Online-Hiring-Portability',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});