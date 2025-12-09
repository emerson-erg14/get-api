/// <reference types="Cypress" />

Cypress.Commands.add('getTodosAgreemeddnts', queryString =>{
    cy.api({
        method: 'GET',
        url: '/agreements'+ queryString})
})

Cypress.Commands.add('getAllAddress', () => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: '/Api/V1/Bmp/Get-And-Save-Installments',
        headers: {
            'Authorization': `Bearer ${token}`
        },
        failOnStatusCode: false,
        timeout: 10000 // Reduzir timeout para 10 segundos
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

Cypress.Commands.add('getAllBenefitsByCpf', (cpf) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/Qi/Get-All-Benefits-By-Cpf/{cpf}?&cpf=${cpf}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});


Cypress.Commands.add('postFinalizationOperation', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Operation/Finalization',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postUnicoCheckUpdateProcess', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/UnicoCheck/Update-Process',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postOperationSendDocumentsList', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Operation/Send-Documents-List',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});


Cypress.Commands.add('postAllBenefitsByRegister', (registerId) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: `/Api/V1/Qi/Get-All-Benefits-By-Register/{RegisterId}?&registerId=${registerId}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('putIndicationAddDetail', (body) => {
    return cy.request({
        method: 'PUT',
        url: '/Api/V1/Indication/Add-Detail',
        body: body,
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('putIndicationUpdateDetail', (body) => {
    return cy.request({
        method: 'PUT',
        url: '/Api/V1/Indication/Update-Detail',
        body: body,
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postOperationSimulationFgts', (cpf, idTabela, idTypeOperation, body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: `/Api/V1/Operation/Simulation-FGTS?cpf=${cpf}&idTabela=${idTabela}&idTypeOperation=${idTypeOperation}`,
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postOperationOnlineHiring', (idIndicator, body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: `/Api/V1/Operation/Online-Hiring?idIndicator=${idIndicator}`,
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getOperationCheckAvailableBalanceSiape', (cpf, bancarizadora) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/Operation/Check-Available-Balance-Siape?cpf=${cpf}&bancarizadora=${bancarizadora}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postOperationOnlineSiape', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Operation/Online-Siape',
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
        failOnStatusCode: false
    });
});

