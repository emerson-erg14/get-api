
// Import Application Insights commands
import './appInsightsCommands.js';

/// <reference types="cypress" />

// Comando para fazer login e gerar token do Nemesys
Cypress.Commands.add('loginDigitacao', () => {
    const apiLoginUrl = Cypress.env('apiLoginUrl') || 'https://inss.hml.in.fintechdocorban.com.br';
    const login = Cypress.env('login') || 'arariwe.consultor';
    const password = Cypress.env('password') || 'Carbh@280100';
    
    return cy.api({
        method: 'POST',
        url: `${apiLoginUrl}/Api/V1/User/Login?saveLog=false`,
        body: {
            "login": login,
            "password": password,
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

// Comando para fazer login no Antares e gerar token
Cypress.Commands.add('loginAntares', () => {
    const antaresUrl = Cypress.env('antaresUrlProd') || 'https://antares.fintechdocorban.com.br/api';
    const login = Cypress.env('antaresLogin') || 'cassiotulio';
    const password = Cypress.env('antaresPassword') || 'Carbh@280100';
    const ipUser = Cypress.env('antaresIpUser') || '45.6.130.27';
    const latitude = Cypress.env('antaresLatitude') || '-19.626891439770798';
    const longitude = Cypress.env('antaresLongitude') || '-44.04796943598317';
    
    return cy.api({
        method: 'POST',
        url: `${antaresUrl}/Api/V1/User/Login?saveLog=true`,
        body: {
            "Login": login,
            "Password": password,
            "IpUser": ipUser,
            "Latitude": parseFloat(latitude),
            "Longitude": parseFloat(longitude)
        },
        headers: {
            'Accept': 'application/json, text/plain, */*',
            'Pragma': 'no-cache',
            'Expires': 'Sat, 01 Jan 2000 00:00:00 GMT',
            'sec-ch-ua': '"Google Chrome";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache',
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
            'Request-Context': 'appId=cid-v1:187eb873-f8b8-461b-bc53-cf50803009d8'
        }
    }).then((response) => {
        expect(response.status).to.eql(200);
        expect(response.body).to.not.be.null;
        expect(response.body.access_token).to.not.be.null;
        expect(response.body.access_token).to.not.be.undefined;

        // Armazena o token no localStorage e no Cypress.env
        const token = response.body.access_token;
        
        // Log do token para debug (primeiros e últimos caracteres)
        cy.log(`Token Antares gerado: ${token.substring(0, 50)}...${token.substring(token.length - 20)}`);
        cy.log(`Token Antares completo armazenado no Cypress.env`);
        
        // Armazena no localStorage usando cy.window() para garantir que funcione
        cy.window().then((win) => {
            win.localStorage.setItem('token_antares', token);
        });
        
        // Armazena no Cypress.env com nome específico para Antares
        Cypress.env('token_antares', token);
        
        // Verifica se há cookies na resposta e armazena o app_token se existir
        let appToken = null;
        
        // Log de todos os headers para debug
        cy.log('Headers da resposta do login Antares:', JSON.stringify(response.headers));
        
        if (response.headers['set-cookie']) {
            const cookies = Array.isArray(response.headers['set-cookie']) 
                ? response.headers['set-cookie'] 
                : [response.headers['set-cookie']];
            cy.log('Cookies encontrados:', JSON.stringify(cookies));
            const appTokenMatch = cookies.find(cookie => cookie && cookie.includes('app_token='));
            if (appTokenMatch) {
                appToken = appTokenMatch.split('app_token=')[1].split(';')[0];
                Cypress.env('app_token_antares', appToken);
                cy.log(`Cookie app_token Antares capturado do header: ${appToken}`);
            }
        }
        
        // Também tenta pegar cookies do navegador
        cy.getCookies().then((cookies) => {
            cy.log('Cookies do navegador:', JSON.stringify(cookies));
            const appTokenCookie = cookies.find(cookie => cookie.name === 'app_token');
            if (appTokenCookie) {
                appToken = appTokenCookie.value;
                Cypress.env('app_token_antares', appToken);
                cy.log(`Cookie app_token Antares capturado do navegador: ${appToken}`);
            }
            
            // Se não encontrou o cookie, loga um aviso
            if (!appToken) {
                cy.log('AVISO: Cookie app_token Antares não foi encontrado na resposta do login');
            }
        });
        
        // Log da resposta completa para debug
        cy.log('Resposta do login Antares:', JSON.stringify({
            status: response.status,
            authenticated: response.body.authenticated,
            hasToken: !!response.body.access_token,
            tokenLength: response.body.access_token ? response.body.access_token.length : 0
        }));
        
        cy.log('Token Antares armazenado com sucesso');
        
        // Retorna o token para uso em outras funções
        return cy.wrap(token);
    });
});