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

Cypress.Commands.add('validateSwagger', (swaggerUrl) => {
    const validatorUrl = `https://validator.swagger.io/validator/debug?url=${swaggerUrl}`;
    
    return cy.request({
        method: 'GET',
        url: validatorUrl,
        failOnStatusCode: false
    }).then((response) => {
        expect(response.status).to.eql(200);
        
        // Verifica se a resposta contém dados
        expect(response.body).to.not.be.null;
        
        // Se há mensagens no JSON, significa que há erros
        if (response.body.schemaValidationMessages && response.body.schemaValidationMessages.length > 0) {
            cy.log('❌ Swagger validation failed with errors:');
            cy.log(JSON.stringify(response.body.schemaValidationMessages, null, 2));
            throw new Error(`Swagger validation failed. Found ${response.body.schemaValidationMessages.length} error(s).`);
        } else {
            cy.log('✅ Swagger validation successful - no errors found');
        }
        
        // Store the response body for later use
        cy.wrap(response.body).as('swaggerResponse');
    }).then(() => {
        // Return the stored response body
        return cy.get('@swaggerResponse');
    });
});