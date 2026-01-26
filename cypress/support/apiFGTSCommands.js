/// <reference types="cypress" />

// Função auxiliar para gerar headers padrão
function getDefaultHeaders(token) {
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
    let appToken = Cypress.env('app_token');
    
    if (appToken) {
        headers['Cookie'] = `app_token=${appToken}`;
    }
    
    return headers;
}

// Comando para obter todos os tipos de operação por grupo e produtos
Cypress.Commands.add('getAllOperationTypesByGroupAndProducts', () => {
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
        if (!appToken) {
            appToken = 'a8f5f167-f44e-4c21-9a3b-8c7d6e9f0a1b';
            Cypress.env('app_token', appToken);
        }
        
        const headers = getDefaultHeaders(token);
        const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
        
        // Garante que o cookie está nos headers
        if (appToken && !headers['Cookie']) {
            headers['Cookie'] = `app_token=${appToken}`;
        }
        
        return cy.api({
            method: 'POST',
            url: `${apiBaseUrl}/Api/V1/OperationType/Get-All-By-Group-And-Products`,
            body: [],
            headers: headers
        });
    });
});

// Comando para obter todas as configurações de simulação
Cypress.Commands.add('getAllConfigurationSimulation', () => {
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
        if (!appToken) {
            appToken = 'a8f5f167-f44e-4c21-9a3b-8c7d6e9f0a1b';
            Cypress.env('app_token', appToken);
        }
        
        const headers = getDefaultHeaders(token);
        const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
        
        // Garante que o cookie está nos headers
        if (appToken && !headers['Cookie']) {
            headers['Cookie'] = `app_token=${appToken}`;
        }
        
        return cy.api({
            method: 'GET',
            url: `${apiBaseUrl}/Api/V1/ConfigurationSimulation/Get-All`,
            headers: headers
        });
    });
});

// Comando para verificar saldo disponível
Cypress.Commands.add('checkAvailableBalance', (cpf, typeQuery) => {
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
        if (!appToken) {
            appToken = 'a8f5f167-f44e-4c21-9a3b-8c7d6e9f0a1b';
            Cypress.env('app_token', appToken);
        }
        
        const headers = getDefaultHeaders(token);
        const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
        
        // Garante que o cookie está nos headers
        if (appToken && !headers['Cookie']) {
            headers['Cookie'] = `app_token=${appToken}`;
        }
        
        return cy.api({
            method: 'GET',
            url: `${apiBaseUrl}/Api/V1/Operation/Check-Available-Balance?cpf=${cpf}&typeQuery=${typeQuery}`,
            headers: headers
        });
    });
});

// Comando para obter lista de consultas ativas por registro
Cypress.Commands.add('getListQueryActiveByRegister', (rowIni, rowFim, internalQuery) => {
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
        if (!appToken) {
            appToken = 'a8f5f167-f44e-4c21-9a3b-8c7d6e9f0a1b';
            Cypress.env('app_token', appToken);
        }
        
        const headers = getDefaultHeaders(token);
        const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
        
        // Garante que o cookie está nos headers
        if (appToken && !headers['Cookie']) {
            headers['Cookie'] = `app_token=${appToken}`;
        }
        
        return cy.api({
            method: 'GET',
            url: `${apiBaseUrl}/Api/V1/QueryBalanceFgts/Get-List-Query-Active-By-Register?rowIni=${rowIni}&rowFim=${rowFim}&internalQuery=${internalQuery}`,
            headers: headers
        });
    });
});

