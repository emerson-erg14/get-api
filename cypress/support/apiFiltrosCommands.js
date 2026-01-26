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
        
        const headers = getAntaresHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${antaresUrl}/Api/V1/Operation/Get-All-By-Anti-Fraud`,
            body: bodyJson,
            headers: headers
        });
    });
});
