/// <reference types="cypress" />
const { getDefaultHeaders, getToken, getBaseUrl } = require('./headers');

// Comando para cancelar operação
Cypress.Commands.add('cancelOperation', (idOperation, idStatus, reason = '') => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'DELETE',
            url: `${nemesysUrl}/Api/V1/Operation/Cancel-Operation?IdOperation=${idOperation}&IdStatus=${idStatus}&reason=${reason}`,
            headers: headers
        });
    });
});

// Comando para obter UnicoCheck por ID de operação
Cypress.Commands.add('getUnicoCheckByIdOperation', (idOperation) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/UnicoCheck/Get-By-IdOperation?idOperation=${idOperation}`,
            headers: headers
        });
    });
});

// Comando para obter registro por CPF e Corban
Cypress.Commands.add('getRegisterByCpfCorban', (cpf) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Register/Get-By-Cpf-Corban/${cpf}`,
            headers: headers
        });
    });
});

// Comando para consultar dados de cliente e benefício Promosys
Cypress.Commands.add('getPromosysConsultaDadosClienteBeneficio', (benefitNumber) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Promosys/Consulta-Dados-Cliente-Beneficio/${benefitNumber}`,
            headers: headers
        });
    });
});

// Comando para obter todos os benefícios QI por CPF
Cypress.Commands.add('getAllBenefitsQiByCpf', (cpf) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Qi/Get-All-Benefits-By-Cpf/${cpf}`,
            headers: headers
        });
    });
});

// Comando para simular operação INSS dívida QI
Cypress.Commands.add('simulationOperationInssDebtQi', (cpf, idTypeOperation, idComissionTable, bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Qi/Simulation-Operation-Inss-Debt?cpf=${cpf}&idTypeOperation=${idTypeOperation}&idComissionTable=${idComissionTable}`,
            body: bodyJson,
            headers: headers
        }).then((response) => {
            // Log da resposta para debug
            console.log(`📥 Response status: ${response.status}`);
            if (response.status !== 200 && response.status !== 204) {
                console.log(`📥 Response body: ${JSON.stringify(response.body).substring(0, 500)}`);
            }
            return response;
        });
    });
});

// Comando para operação online INSS QI
Cypress.Commands.add('onlineInssQi', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Qi/Online-Inss`,
            body: bodyJson,
            headers: headers
        }).then((response) => {
            // Log da resposta para debug
            console.log(`📥 Response status: ${response.status}`);
            if (response.status !== 200 && response.status !== 204) {
                console.log(`📥 Response body: ${JSON.stringify(response.body).substring(0, 500)}`);
            }
            return response;
        });
    });
});

// Comando para obter todos os sub-status de operação por ID de status genérico
Cypress.Commands.add('getAllSubStatusByIdStatusGeneric', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/OperationSubStatus/Get-All-SubStatus-By-Id-Status-Generic`,
            headers: headers
        });
    });
});

// Comando para obter tipo de operação por ID
Cypress.Commands.add('getOperationTypeById', (id) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/OperationType/Get-By-Id/${id}`,
            headers: headers
        });
    });
});

// Comando para obter documentos de operação por ID
Cypress.Commands.add('getDocumentsOperationById', (idOperation, bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Operation/Get-Documents-Operation-By-Id?idOperation=${idOperation}`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para obter dados de portabilidade por ID de operação
Cypress.Commands.add('getPortabilityDataOperationByIdOperation', (idOperation) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/PortabilityDataOperation/Get-By-Id-Operation/${idOperation}`,
            headers: headers
        });
    });
});

// Comando para obter operação parceiro por ID (HML)
Cypress.Commands.add('getOperationPartenerById', (idOperation) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Operation/Get-Operation-Partener-By-Id/${idOperation}`,
            headers: headers
        }).then((response) => {
            // Log da resposta para debug
            console.log(`📥 Response status: ${response.status}`);
            if (response.status !== 200 && response.status !== 204) {
                console.log(`📥 Response body: ${JSON.stringify(response.body).substring(0, 500)}`);
            }
            return response;
        });
    });
});

// Comando para obter operação parceiro por ID (PROD)
Cypress.Commands.add('getOperationPartenerByIdProd', (idOperation) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Operation/Get-Operation-Partener-By-Id/${idOperation}`,
            headers: headers
        });
    });
});

// Comando para listar tabelas de comissão INSS QI
Cypress.Commands.add('listTableComissionInssQi', (id) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Qi/List-Table-Comission-Inss/${id}`,
            headers: headers
        });
    });
});

// Comando para obter log de envio de dados de operação por ID
Cypress.Commands.add('getOperationByIdOpLogSendData', (idOperation) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Operation/Get-By-Id-Op-Log-Send-Data/${idOperation}`,
            headers: headers
        });
    });
});

// Comando para obter log antigo de acompanhamento de operação por ID
Cypress.Commands.add('getOperationByIdOpLogOldAccompaniment', (idOperation) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Operation/Get-By-Id-Op-Log-Old-Accompaniment/${idOperation}`,
            headers: headers
        });
    });
});

// Comando para obter tabelas de portabilidade e refinanciamento
Cypress.Commands.add('getPortabilityRefinancingTables', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/CommissionTable/Get-Portability-Refinancing-Tables`,
            headers: headers
        });
    });
});

// Comando para simular por desembolso INSS Novo
Cypress.Commands.add('simulateByDisbursementInssNovo', (idCommissionTable, bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Qi/Simulate-By-Disbursement-Inss-Novo?idCommissionTable=${idCommissionTable}`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para enviar link de autorização de benefício
Cypress.Commands.add('sendLinkAuthorizationBenefit', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Qi/Send-Link-Authorization-Benefit`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para contratação online de portabilidade e refinanciamento
Cypress.Commands.add('onlineHiringPortabilityRefinancing', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        // Log para debug: verificar se o body está sendo serializado corretamente
        const bodyString = JSON.stringify(bodyJson);
        cy.log(`📤 Body size: ${bodyString.length} characters`);
        cy.log(`📤 Base64 length: ${bodyJson.Documents?.[0]?.base64?.length || 0} characters`);
        cy.log(`📤 Cookie header: ${headers['Cookie'] || 'NOT FOUND'}`);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Qi/Online-Hiring-Portability-Refinancing`,
            body: bodyJson,
            headers: headers,
            timeout: 100000
        }).then((response) => {
            // Log da resposta para debug - usando console.log para evitar mistura async/sync
            console.log(`📥 Response status: ${response.status}`);
            if (response.status !== 200 && response.status !== 204) {
                console.log(`📥 Response body: ${JSON.stringify(response.body).substring(0, 500)}`);
            }
            return response;
        });
    });
});

// Comando para obter lista de benefícios QI
Cypress.Commands.add('getBenefitListQi', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Qi/Benefit-List`,
            headers: headers
        });
    });
});

// Comando para adicionar consulta de benefício QI
Cypress.Commands.add('addConsultBenefitQi', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token, {
            xApiKey: '05a45e8e-82ef-436a-9ccc-61ee742868a3'
        });
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Qi/Add-Consult-Benefit`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para obter últimos 3 extratos
Cypress.Commands.add('getLast3Statements', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Statement/Get-Last-3-Statements`,
            headers: headers
        });
    });
});
