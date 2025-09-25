/// <reference types="Cypress" />

Cypress.Commands.add('generateTokenAsAdmin', () => {
    return cy.api({
        method: 'POST',
        url: '/Api/V1/User/Login?saveLog=false',
        body: {
            login: Cypress.env('login'),
            password: Cypress.env('password')
        }
    }).then((response) => {
        expect(response.status).to.eql(200);
        expect(response.body.access_token).to.not.be.null;

        // Armazena o token no localStorage
        window.localStorage.setItem('token', response.body.access_token);

        // Retorna o token para uso em outras funções
        return response.body.access_token;
    });
});