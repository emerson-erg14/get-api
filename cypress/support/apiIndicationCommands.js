/// <reference types="Cypress" />

Cypress.Commands.add('putIndicationAddDetail', (body) => {
    const token = localStorage.getItem('token');
    
    if (!token) {
        cy.generateTokenAsAdmin();
    }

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
    const token = localStorage.getItem('token');
    
    if (!token) {
        cy.generateTokenAsAdmin();
    }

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

