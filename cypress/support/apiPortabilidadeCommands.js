/// <reference types="Cypress" />

Cypress.Commands.add('getQiAllBenefitsByCpf', (cpf) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/Qi/Get-All-Benefits-By-Cpf/${cpf}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postQiSendLinkAuthorizationBenefit', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Qi/Send-Link-Authorization-Benefit',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getCommissionTableGetPortabilityRefinancingTables', () => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: '/Api/V1/CommissionTable/Get-Portability-Refinancing-Tables',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getPortabilityDataOperationGetPortabilityRefinancingByIdOperation', (idOperation) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/PortabilityDataOperation/Get-Portability-Refinancing-By-Id-Operation/${idOperation}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getPromosysConsultaOffline', (numBeneficio) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/Promosys/Consulta-Offline/${numBeneficio}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postQiSimulationOperationPortabilityRefinancing', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Qi/Simulation-Operation-Portability-Refinancing',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('postQiOnlineHiringPortabilityRefinancing', (body) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'POST',
        url: '/Api/V1/Qi/Online-Hiring-Portability-Refinancing',
        body: body,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getQiSetNewValuesRefinancing', (idOperation, idCommissionTable) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/Qi/Set-New-Values-Refinancing/${idOperation}/${idCommissionTable}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getQiSetNewValuesRefinancingPortabilityIsPaid', (idOperation, idCommissionTable) => {
    const token = localStorage.getItem('token') || cy.generateTokenAsAdmin();

    return cy.request({
        method: 'GET',
        url: `/Api/V1/Qi/Set-New-Values-Refinancing-Portability-Is-Paid/${idOperation}/${idCommissionTable}`,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        failOnStatusCode: false
    });
});
