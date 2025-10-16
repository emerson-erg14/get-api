/// <reference types="Cypress" />

describe('Swagger Validation', () => {

    it('Deve validar o Swagger da API', () => {
        // URL do Swagger que será validada
        // Pode ser configurada via variável de ambiente ou usar a URL padrão
        const swaggerUrl = Cypress.env('swaggerUrl') || 'https://api.nossafintech.com.br/swagger/v1/swagger.json';
        
        cy.log(`Validating Swagger from: ${swaggerUrl}`);
        
        // Chama o comando personalizado para validar o Swagger
        cy.validateSwagger(swaggerUrl).then((response) => {
            // Verifica se a resposta é válida
            expect(response).to.not.be.null;
            
            // Se chegou até aqui, significa que não há erros
            cy.log('✅ Swagger validation completed successfully');
            Cypress.env('Status_Code', 200);
        });
    });

    it('Deve validar o Swagger com URL customizada', () => {
        // Teste adicional para validar com uma URL específica
        const customSwaggerUrl = 'https://api.nossafintech.com.br/swagger/v1/swagger.json';
        
        cy.log(`Validating custom Swagger URL: ${customSwaggerUrl}`);
        
        cy.validateSwagger(customSwaggerUrl).then((response) => {
            expect(response).to.not.be.null;
            cy.log('✅ Custom Swagger validation completed successfully');
            Cypress.env('Status_Code', 200);
        });
    });

    it('Deve verificar o status do Swagger (modo informativo)', () => {
        // Este teste não falha se houver erros, apenas reporta o status
        const swaggerUrl = Cypress.env('swaggerUrl') || 'https://api.nossafintech.com.br/swagger/v1/swagger.json';
        const validatorUrl = `https://validator.swagger.io/validator/debug?url=${swaggerUrl}`;
        
        cy.request({
            method: 'GET',
            url: validatorUrl,
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            
            if (response.body.messages && response.body.messages.length > 0) {
                cy.log(`⚠️ Swagger tem ${response.body.messages.length} problema(s) encontrado(s):`);
                response.body.messages.forEach((message, index) => {
                    cy.log(`${index + 1}. ${message.message || message}`);
                });
            } else {
                cy.log('✅ Swagger está válido - nenhum problema encontrado');
            }
            
            Cypress.env('Status_Code', response.status);
        });
    });

});
