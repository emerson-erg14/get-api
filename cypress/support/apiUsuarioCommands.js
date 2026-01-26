/// <reference types="cypress" />

// Função auxiliar para gerar Request-Id único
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

// Função auxiliar para gerar headers padrão do Antares
const getAntaresHeaders = (token, includeContentType = false) => {
    const headers = {
        'Accept': 'application/json, text/plain, */*',
        'Authorization': `Bearer ${token}`,
        'Cache-Control': 'no-cache',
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
    
    if (includeContentType) {
        headers['Content-Type'] = 'application/json';
    }
    
    return headers;
};

// Comando para obter registro por parâmetros
Cypress.Commands.add('getRegisterByParams', (name, tipoCadastro = null) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        let queryParams = `name=${encodeURIComponent(name)}`;
        if (tipoCadastro) {
            queryParams += `&tipoCadastro=${tipoCadastro}`;
        }
        
        return cy.api({
            method: 'GET',
            url: `${antaresUrl}/Api/V1/Register/Get-Register-By-Params?${queryParams}`,
            headers: getAntaresHeaders(token)
        });
    });
});

// Comando para obter registro por ID
Cypress.Commands.add('getRegisterById', (id) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        return cy.api({
            method: 'GET',
            url: `${antaresUrl}/Api/V1/Register/Get-By-Id/${id}`,
            headers: getAntaresHeaders(token)
        });
    });
});

// Comando para obter usuários paginados
Cypress.Commands.add('getAllUsersPagination', (initRow, endRow, login) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        const queryParams = `initRow=${initRow}&endRow=${endRow}&login=${login}`;
        
        return cy.api({
            method: 'GET',
            url: `${antaresUrl}/Api/V1/User/Get-All-Pagination?${queryParams}`,
            headers: getAntaresHeaders(token)
        });
    });
});

// Comando para obter registro por filtro
Cypress.Commands.add('getRegisterByFilter', (bodyJson) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        return cy.api({
            method: 'POST',
            url: `${antaresUrl}/Api/V1/Register/Get-By-Filter-Register`,
            body: bodyJson,
            headers: getAntaresHeaders(token, true)
        });
    });
});

// Comando para obter registro por filtro (outro endpoint)
Cypress.Commands.add('getRegisterByFilterGeneral', (bodyJson) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        return cy.api({
            method: 'POST',
            url: `${antaresUrl}/Api/V1/Register/Get-By-Filter`,
            body: bodyJson,
            headers: getAntaresHeaders(token, true)
        });
    });
});

// Comando para atualizar usuário interno
Cypress.Commands.add('updateUserInternal', (bodyJson) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        return cy.api({
            method: 'POST',
            url: `${antaresUrl}/Api/V1/User/Update-User-Internal`,
            body: bodyJson,
            headers: getAntaresHeaders(token, true)
        });
    });
});

// Comando para obter todos os tipos de requisição de registro
Cypress.Commands.add('getAllRegisterRequestTypes', () => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        return cy.api({
            method: 'GET',
            url: `${antaresUrl}/Api/V1/Register/Get-All-Register-Request-Types`,
            headers: getAntaresHeaders(token)
        });
    });
});

// Comando para obter todos os grupos de requisição
Cypress.Commands.add('getAllRequestGroups', () => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        return cy.api({
            method: 'GET',
            url: `${antaresUrl}/Api/V1/User/Get-All-Request-Groups`,
            headers: getAntaresHeaders(token)
        });
    });
});

// Comando para obter detalhes de edição por login
Cypress.Commands.add('getDetailEditByLogin', (login) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        return cy.api({
            method: 'GET',
            url: `${antaresUrl}/Api/V1/User/Get-Detail-Edit-By-Login?login=${login}`,
            headers: getAntaresHeaders(token)
        });
    });
});

// Comando para fazer login (validação de token)
Cypress.Commands.add('loginUserAntares', (bodyJson) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        return cy.api({
            method: 'POST',
            url: `${antaresUrl}/Api/V1/User/Login?saveLog=true`,
            body: bodyJson,
            headers: getAntaresHeaders(token, true)
        });
    });
});

// Comando para adicionar usuário interno
Cypress.Commands.add('addUserInternal', (bodyJson) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        return cy.api({
            method: 'POST',
            url: `${antaresUrl}/Api/V1/User/Add-User-Internal`,
            body: bodyJson,
            headers: getAntaresHeaders(token, true)
        });
    });
});

// Comando para deletar usuário interno
Cypress.Commands.add('deleteUserInternal', (login) => {
    return cy.window().then((win) => {
        const token = Cypress.env('token_antares');
        expect(token).to.not.be.null;
        
        const antaresUrl = Cypress.env('antaresUrlProd');
        expect(antaresUrl).to.not.be.null;
        
        return cy.api({
            method: 'DELETE',
            url: `${antaresUrl}/Api/V1/User/Delete-User-Internal?login=${login}`,
            headers: getAntaresHeaders(token)
        });
    });
});
