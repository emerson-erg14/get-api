/// <reference types="cypress" />

// Função auxiliar para gerar headers padrão do Antares
const getAntaresHeaders = (token) => {
    const headers = {
        'Accept': 'application/json, text/plain, */*',
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Pragma': 'no-cache',
        'Expires': 'Sat, 01 Jan 2000 00:00:00 GMT',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Google Chrome";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
        'Cache-Control': 'no-cache',
        'Sec-Fetch-Dest': 'empty',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Site': 'same-origin',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'Connection': 'keep-alive',
        'Accept-Encoding': 'gzip, deflate, br'
    };
    
    return headers;
};

// Comando para obter todas as operações por anti-fraud
Cypress.Commands.add('getAllByAntiFraud', (bodyJson) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        expect(token).to.not.be.undefined;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        expect(antaresUrl).to.not.be.undefined;
        
        // Gera um Request-Id único no formato do Postman
        const generateRequestId = () => {
            const hex = (n) => {
                const chars = '0123456789abcdef';
                let result = '';
                for (let i = 0; i < n; i++) {
                    result += chars[Math.floor(Math.random() * chars.length)];
                }
                return result;
            };
            return `|${hex(32)}.${hex(16)}`;
        };
        
        const headers = {
            'Accept': 'application/json, text/plain, */*',
            'Authorization': `Bearer ${token}`,
            'Cache-Control': 'no-cache',
            'Content-Type': 'application/json',
            'Cookie': 'app_token=a8f5f167-f44e-4c21-9a3b-8c7d6e9f0a1b',
            'Expires': 'Sat, 01 Jan 2000 00:00:00 GMT',
            'Pragma': 'no-cache',
            'Request-Context': 'appId=cid-v1:187eb873-f8b8-461b-bc53-cf50803009d8',
            'Request-Id': generateRequestId(),
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
            'sec-ch-ua': '"Google Chrome";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"'
        };
        
        return cy.api({
            method: 'POST',
            url: `${antaresUrl}/Api/V1/Operation/Get-All-By-Anti-Fraud`,
            body: bodyJson,
            headers: headers,
            timeout: 40000 // 40 segundos para aguardar a resposta
        });
    });
});

// Comando para obter operações por anti-fraud externo
Cypress.Commands.add('getByExternalAntiFraud', (bodyJson) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        expect(token).to.not.be.undefined;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        expect(antaresUrl).to.not.be.undefined;
        
        // Gera um Request-Id único no formato do Postman
        const generateRequestId = () => {
            const hex = (n) => {
                const chars = '0123456789abcdef';
                let result = '';
                for (let i = 0; i < n; i++) {
                    result += chars[Math.floor(Math.random() * chars.length)];
                }
                return result;
            };
            return `|${hex(32)}.${hex(16)}`;
        };
        
        const headers = {
            'Accept': 'application/json, text/plain, */*',
            'Authorization': `Bearer ${token}`,
            'Cache-Control': 'no-cache',
            'Content-Type': 'application/json',
            'Cookie': 'app_token=a8f5f167-f44e-4c21-9a3b-8c7d6e9f0a1b',
            'Expires': 'Sat, 01 Jan 2000 00:00:00 GMT',
            'Pragma': 'no-cache',
            'Request-Context': 'appId=cid-v1:187eb873-f8b8-461b-bc53-cf50803009d8',
            'Request-Id': generateRequestId(),
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
            'sec-ch-ua': '"Google Chrome";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"'
        };
        
        return cy.api({
            method: 'POST',
            url: `${antaresUrl}/Api/V1/Operation/Get-By-External-Anti-Fraud`,
            body: bodyJson,
            headers: headers,
            timeout: 30000 // 30 segundos para aguardar a resposta
        });
    });
});

// Comando para obter operações de parceiro interno
Cypress.Commands.add('getOperationsPartenerInternal', (bodyJson) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        expect(token).to.not.be.undefined;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        expect(antaresUrl).to.not.be.undefined;
        
        // Gera um Request-Id único no formato do Postman
        const generateRequestId = () => {
            const hex = (n) => {
                const chars = '0123456789abcdef';
                let result = '';
                for (let i = 0; i < n; i++) {
                    result += chars[Math.floor(Math.random() * chars.length)];
                }
                return result;
            };
            return `|${hex(32)}.${hex(16)}`;
        };
        
        const headers = {
            'Accept': 'application/json, text/plain, */*',
            'Authorization': `Bearer ${token}`,
            'Cache-Control': 'no-cache',
            'Content-Type': 'application/json',
            'Cookie': 'app_token=a8f5f167-f44e-4c21-9a3b-8c7d6e9f0a1b',
            'Expires': 'Sat, 01 Jan 2000 00:00:00 GMT',
            'Pragma': 'no-cache',
            'Request-Context': 'appId=cid-v1:187eb873-f8b8-461b-bc53-cf50803009d8',
            'Request-Id': generateRequestId(),
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
            'sec-ch-ua': '"Google Chrome";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"'
        };
        
        return cy.api({
            method: 'POST',
            url: `${antaresUrl}/Api/V1/Operation/Get-Operations-Partener-Internal`,
            body: bodyJson,
            headers: headers,
            timeout: 30000 // 30 segundos para aguardar a resposta
        });
    });
});
