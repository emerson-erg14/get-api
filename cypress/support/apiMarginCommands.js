/// <reference types="Cypress" />

Cypress.Commands.add('getAllMargins', (queryParams, headers = {}) => {
    const queryString = Object.keys(queryParams)
        .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(queryParams[key])}`)
        .join('&');

    cy.api({
        method: 'GET',
        url: `/margins?${queryString}`,
        headers: headers
    });
});


Cypress.Commands.add('postReserv', (body, headers) => {
    cy.api({
        method: 'POST',
        url: '/margins/reserve',
        body: body,
        headers: headers
    });
});

Cypress.Commands.add('deleteReserv', (body, headers) => {
    cy.api({
        method: 'DELETE',
        url: '/margins/cancel',
        body: body,
        headers: headers,
        failOnStatusCode: false
    });
});


Cypress.Commands.add('getTodosAgreements', () =>{
    cy.api({
        method: 'GET',
        url: '/agreements'})
})

Cypress.Commands.add('getTodosAgreementsId', (id) =>{
    cy.api({
        method: 'GET',
        url: '/agreements/'+id})
})

