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
    let appToken = Cypress.env('app_token');
    
    if (appToken) {
        headers['Cookie'] = `app_token=${appToken}`;
    }
    
    return headers;
};

// Adicione aqui os comandos específicos para IN100 - Solicitações de Autorização
// Exemplo:
// Cypress.Commands.add('solicitarAutorizacaoIN100', (bodyJson) => {
//     return cy.window().then((win) => {
//         const token = Cypress.env('token') || win.localStorage.getItem('token');
//         expect(token).to.not.be.null;
//         expect(token).to.not.be.undefined;
//         
//         const apiBaseUrl = Cypress.env('apiBaseUrl') || 'https://inss.hml.in.fintechdocorban.com.br';
//         const headers = getDefaultHeaders(token);
//         
//         return cy.api({
//             method: 'POST',
//             url: `${apiBaseUrl}/Api/V1/IN100/SolicitarAutorizacao`,
//             body: bodyJson,
//             headers: headers
//         });
//     });
// });
