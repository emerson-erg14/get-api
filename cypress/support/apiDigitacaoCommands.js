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

// Comando para fazer login e gerar token
Cypress.Commands.add('loginDigitacao', () => {
    return cy.api({
        method: 'POST',
        url: 'https://api.nossafintech.com.br/Api/V1/User/Login?saveLog=false',
        body: {
            "login": "arariwe.consultor",
            "password": "Carbh@280100",
        },
        headers: {
            'Accept': 'application/json, text/plain, */*',
            'Content-Type': 'application/json'
        }
    }).then((response) => {
        expect(response.status).to.eql(200);
        expect(response.body).to.not.be.null;
        expect(response.body.access_token).to.not.be.null;
        expect(response.body.access_token).to.not.be.undefined;

        // Armazena o token no localStorage e no Cypress.env
        const token = response.body.access_token;
        
        // Log do token para debug (primeiros e últimos caracteres)
        cy.log(`Token gerado: ${token.substring(0, 50)}...${token.substring(token.length - 20)}`);
        cy.log(`Token completo armazenado no Cypress.env`);
        
        // Armazena no localStorage usando cy.window() para garantir que funcione
        cy.window().then((win) => {
            win.localStorage.setItem('token', token);
        });
        
        // Armazena no Cypress.env
        Cypress.env('token', token);
        
        // Verifica se há cookies na resposta e armazena o app_token se existir
        let appToken = null;
        
        // Log de todos os headers para debug
        cy.log('Headers da resposta do login:', JSON.stringify(response.headers));
        
        if (response.headers['set-cookie']) {
            const cookies = Array.isArray(response.headers['set-cookie']) 
                ? response.headers['set-cookie'] 
                : [response.headers['set-cookie']];
            cy.log('Cookies encontrados:', JSON.stringify(cookies));
            const appTokenMatch = cookies.find(cookie => cookie && cookie.includes('app_token='));
            if (appTokenMatch) {
                appToken = appTokenMatch.split('app_token=')[1].split(';')[0];
                Cypress.env('app_token', appToken);
                cy.log(`Cookie app_token capturado do header: ${appToken}`);
            }
        }
        
        // Também tenta pegar cookies do navegador
        cy.getCookies().then((cookies) => {
            cy.log('Cookies do navegador:', JSON.stringify(cookies));
            const appTokenCookie = cookies.find(cookie => cookie.name === 'app_token');
            if (appTokenCookie) {
                appToken = appTokenCookie.value;
                Cypress.env('app_token', appToken);
                cy.log(`Cookie app_token capturado do navegador: ${appToken}`);
            }
            
            // Se não encontrou o cookie, loga um aviso
            if (!appToken) {
                cy.log('AVISO: Cookie app_token não foi encontrado na resposta do login');
            }
        });
        
        // Log da resposta completa para debug
        cy.log('Resposta do login:', JSON.stringify({
            status: response.status,
            authenticated: response.body.authenticated,
            hasToken: !!response.body.access_token,
            tokenLength: response.body.access_token ? response.body.access_token.length : 0
        }));
        
        cy.log('Token armazenado com sucesso');
        
        // Retorna o token para uso em outras funções
        return cy.wrap(token);
    });
});

// Comando para obter indicadores por parceiro
Cypress.Commands.add('getIndicatorsByPartner', (status) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token') || win.localStorage.getItem('token');
        expect(token).to.not.be.null;
        expect(token).to.not.be.undefined;
        
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `https://nemesys.nossafintech.com.br/Api/V1/Register/Get-Indicators-By-Partner?status=${status}`,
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
        
        return cy.api({
            method: 'POST',
            url: 'https://nemesys.nossafintech.com.br/api/Api/V1/OperationType/Get-All-By-Group-And-Products',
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
        
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `https://nemesys.nossafintech.com.br/Api/V1/Operation/Get-All-Commission-Table-By-Id-Operation/${idOperation}`,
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
        
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `https://nemesys.nossafintech.com.br/Api/V1/Bank/Get-All-By-Id-Type-Operation?idTypeOperation=${idTypeOperation}`,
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
        
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `https://nemesys.nossafintech.com.br/Api/V1/Register/Get-By-Cpf-Corban/${cpf}`,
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
        
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: 'https://nemesys.nossafintech.com.br/Api/V1/Bank/Get-All',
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
        
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `https://nemesys.nossafintech.com.br/Api/V1/Qi/Verify-Tac-Elegible?cpf=${cpf}`,
            headers: headers
        });
    });
});

