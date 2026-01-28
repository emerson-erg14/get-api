/// <reference types="cypress" />

/**
 * Função centralizada para gerar headers padrão das requisições
 * @param {string} token - Token de autenticação Bearer
 * @param {object} options - Opções adicionais para headers
 * @param {string} options.xApiKey - Chave API para endpoints específicos
 * @param {string} options.appToken - Token de aplicação para cookie
 * @returns {object} Objeto com headers configurados
 */
function getDefaultHeaders(token, options = {}) {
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
    
    // Adiciona cookie app_token se fornecido, se existir no Cypress.env, ou usa valor padrão
    let appToken = options.appToken || Cypress.env('app_token') || 'a8f5f167-f44e-4c21-9a3b-8c7d6e9f0a1b';
    
    if (appToken) {
        headers['Cookie'] = `app_token=${appToken}`;
    }
    
    // Adiciona x-api-key se fornecido
    if (options.xApiKey) {
        headers['x-api-key'] = options.xApiKey;
    }
    
    return headers;
}

/**
 * Função centralizada para obter e validar token
 * @param {Window} win - Objeto window do Cypress
 * @param {string} tokenType - Tipo de token: 'default' ou 'antares'
 * @returns {string} Token validado
 */
function getToken(win, tokenType = 'default') {
    let token;
    
    if (tokenType === 'antares') {
        token = Cypress.env('token_antares');
    } else {
        token = Cypress.env('token') || win.localStorage.getItem('token');
    }
    
    expect(token).to.not.be.null;
    expect(token).to.not.be.undefined;
    
    return token;
}

/**
 * Função centralizada para obter URL base da API
 * @param {string} urlType - Tipo de URL: 'api', 'nemesys' ou 'antares'
 * @returns {string} URL base
 */
function getBaseUrl(urlType = 'api') {
    let url;
    
    switch (urlType) {
        case 'nemesys':
            url = Cypress.env('nemesysUrlProd') || 'https://nemesys.nossafintech.com.br/api';
            break;
        case 'antares':
            url = Cypress.env('antaresUrlProd');
            expect(url).to.not.be.null;
            expect(url).to.not.be.undefined;
            break;
        case 'api':
        default:
            url = Cypress.env('apiBaseUrl') || 'https://api.nossafintech.com.br';
            break;
    }
    
    return url;
}

// Exporta as funções para uso nos comandos (CommonJS)
module.exports = { getDefaultHeaders, getToken, getBaseUrl };
