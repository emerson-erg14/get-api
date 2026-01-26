/// <reference types="cypress" />

// Função auxiliar para gerar headers padrão
const getDefaultHeaders = (token) => {
    const headers = {
        'Accept': 'application/json, text/plain, */*',
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
        'Sec-Fetch-Dest': 'empty',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Site': 'same-origin',
        'sec-ch-ua': '"Google Chrome";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Accept-Encoding': 'gzip, deflate, br'
    };
    
    // Adiciona cookie app_token se existir
    // Tenta pegar do Cypress.env primeiro
    let appToken = Cypress.env('app_token');
    
    // Se não encontrou, tenta pegar do localStorage via window
    // (isso é feito dentro do comando que chama getDefaultHeaders)
    
    if (appToken) {
        headers['Cookie'] = `app_token=${appToken}`;
    }
    
    return headers;
};

// Comando para obter indicadores por parceiro
Cypress.Commands.add('getIndicatorsByPartner', (status) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token') || win.localStorage.getItem('token');
        expect(token).to.not.be.null;
        expect(token).to.not.be.undefined;
        
        const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${apiBaseUrl}/Api/V1/Register/Get-Indicators-By-Partner?status=${status}`,
            headers: headers
        });
    });
});

// Comando para obter tipos de operação por grupo e produtos
Cypress.Commands.add('getAllByGroupAndProducts', (bodyJson) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token') || win.localStorage.getItem('token');
        expect(token).to.not.be.null;
        expect(token).to.not.be.undefined;
        
        // Tenta pegar o cookie app_token do localStorage se não estiver no Cypress.env
        let appToken = Cypress.env('app_token');
        if (!appToken) {
            appToken = win.localStorage.getItem('app_token');
            if (appToken) {
                Cypress.env('app_token', appToken);
            }
        }
        
        // Se ainda não encontrou, usa o valor do Postman como fallback
        // (isso pode ser necessário se o cookie não for retornado no login)
        if (!appToken) {
            appToken = 'a8f5f167-f44e-4c21-9a3b-8c7d6e9f0a1b';
            Cypress.env('app_token', appToken);
            cy.log('Usando cookie app_token do Postman como fallback');
        }
        
        const headers = getDefaultHeaders(token);
        
        // Garante que o cookie está nos headers
        if (appToken && !headers['Cookie']) {
            headers['Cookie'] = `app_token=${appToken}`;
        }
        
        // Log para debug
        cy.log(`Body sendo enviado: ${JSON.stringify(bodyJson)}`);
        cy.log(`Body tipo: ${typeof bodyJson}`);
        cy.log(`Cookie app_token: ${appToken}`);
        
        // Garante que o body seja enviado como JSON (array será serializado automaticamente)
        const bodyToSend = bodyJson;
        const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
        
        return cy.api({
            method: 'POST',
            url: `${apiBaseUrl}/Api/V1/OperationType/Get-All-By-Group-And-Products`,
            body: bodyToSend,
            headers: headers
        }).then((response) => {
            cy.log(`Status da resposta: ${response.status}`);
            if (response.status !== 200) {
                cy.log(`Resposta de erro: ${JSON.stringify(response.body)}`);
                cy.log(`Headers da resposta: ${JSON.stringify(response.headers)}`);
            }
            return cy.wrap(response);
        });
    });
});

// Comando para obter tabela de comissão por ID de operação
Cypress.Commands.add('getAllCommissionTableByIdOperation', (idOperation) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token') || win.localStorage.getItem('token');
        expect(token).to.not.be.null;
        expect(token).to.not.be.undefined;
        
        const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${apiBaseUrl}/Api/V1/Operation/Get-All-Commission-Table-By-Id-Operation/${idOperation}`,
            headers: headers
        });
    });
});

// Comando para obter bancos por ID de tipo de operação
Cypress.Commands.add('getAllBanksByIdTypeOperation', (idTypeOperation) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token') || win.localStorage.getItem('token');
        expect(token).to.not.be.null;
        expect(token).to.not.be.undefined;
        
        const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${apiBaseUrl}/Api/V1/Bank/Get-All-By-Id-Type-Operation?idTypeOperation=${idTypeOperation}`,
            headers: headers
        });
    });
});

// Comando para obter registro por CPF e Corban
Cypress.Commands.add('getByCpfCorban', (cpf) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token') || win.localStorage.getItem('token');
        expect(token).to.not.be.null;
        expect(token).to.not.be.undefined;
        
        const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${apiBaseUrl}/Api/V1/Register/Get-By-Cpf-Corban/${cpf}`,
            headers: headers
        });
    });
});

// Comando para obter todos os bancos
Cypress.Commands.add('getAllBanks', () => {
    return cy.window().then((win) => {
        const token = Cypress.env('token') || win.localStorage.getItem('token');
        expect(token).to.not.be.null;
        expect(token).to.not.be.undefined;
        
        const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${apiBaseUrl}/Api/V1/Bank/Get-All`,
            headers: headers
        });
    });
});

// Comando para verificar TAC elegível
Cypress.Commands.add('verifyTacElegible', (cpf) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token') || win.localStorage.getItem('token');
        expect(token).to.not.be.null;
        expect(token).to.not.be.undefined;
        
        const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${apiBaseUrl}/Api/V1/Qi/Verify-Tac-Elegible?cpf=${cpf}`,
            headers: headers
        });
    });
});

