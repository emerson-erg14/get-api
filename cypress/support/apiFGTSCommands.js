/// <reference types="Cypress" />

Cypress.Commands.add('getApiAccessControlGetUrlContratacao', (idTypeOp, idCommissionTable) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/APIAccessControl/Get-URL-Contratacao/${idTypeOp}/${idCommissionTable}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getBankGetAll', () => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: '/Api/V1/Bank/Get-All',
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

Cypress.Commands.add('postOperationUploadFiles', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Operation/Upload-Files',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getOperationGetOperationPartenerById', (operationId) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/Operation/Get-Operation-Partener-By-Id/${operationId}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getOperationGetByIdPartnerIntegration', (idOperation) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/Operation/Get-By-Id-Partner-Integration/${idOperation}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postOperationOnlineHiring', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Operation/Online-Hiring',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postOperationSimulationFGTS', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Operation/Simulation-FGTS',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getOperationCheckAvailableBalance', (cpf, typeQuery) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/Operation/Check-Available-Balance?cpf=${cpf}&typeQuery=${typeQuery}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postOperationPaymentResubmissionPartner', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Operation/Payment-Resubmission-Partner',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postOperationGetOperationsAccompanimentByFilter', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Operation/Get-Operations-Accompaniment-By-Filter',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false,
        timeout: 60000
    });
});

Cypress.Commands.add('postQiClearQueryByCpf', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Qi/Clear-Query-By-Cpf',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('deleteQiCancelOperationPartner', (idOperation) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'DELETE',
        url: `/Api/V1/Qi/Cancel-Operation-Partner/${idOperation}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postUserCreateUser', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/User/Create-User',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getUserGetByTypeUserSelected', (typeUser) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/User/Get-By-Type-User-Selected?typeUser=${typeUser}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});
