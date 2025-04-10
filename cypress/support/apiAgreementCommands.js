/// <reference types="Cypress" />

Cypress.Commands.add('getTodosAgreemeddnts', queryString =>{
    cy.api({
        method: 'GET',
        url: '/agreements'+ queryString})
})

Cypress.Commands.add('getAllAgreements', () =>{
    cy.api({
        method: 'GET',
        url: '/agreements'})
})

Cypress.Commands.add('getAllAgreementsId', (id) =>{
    cy.api({
        method: 'GET',
        url: '/agreements/'+id})
})

