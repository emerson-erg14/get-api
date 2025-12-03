/// <reference types="Cypress" />

Cypress.Commands.add('postCelcoinAuthorizeViaCelcoin', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Celcoin/Authorize-Via-Celcoin',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getCelcoinConsultConsignableMargin', () => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: '/Api/V1/Celcoin/Consult-The-Consignable-Margin',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getCelcoinAllConsultDataWorkerByCpf', (cpf) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/Celcoin/Get-All-Consult-Data-Worker-By-Cpf/${cpf}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getCelcoinAllConsultDataWorkerByIdOperation', (idOperation) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/Celcoin/Get-All-Consult-Data-Worker-By-Id-Operation/${idOperation}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postCelcoinSimulationCltCelcoin', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Celcoin/Simulation-CLT-Celcoin',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getCelcoinConsultEmploymentRelationshipByIdConsultor', () => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: '/Api/V1/Celcoin/Get-Consult-Employment-Relationship-By-IdConsultor',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getCelcoinInativeConsult', () => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: '/Api/V1/Celcoin/Inative-Consult',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getCelcoinCancelOperation', () => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: '/Api/V1/Celcoin/Cancel-Operation',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postOperationOnlineHiringPrivateCredit', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Operation/Online-Hiring-Private-Credit',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getCommissionTableCorbanGetAllToPartner', () => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: '/Api/V1/CommissionTableCorban/Get-All-To-Partner',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});
