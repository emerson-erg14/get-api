/// <reference types="cypress" />
const { getDefaultHeaders, getToken, getBaseUrl } = require('./headers');

// Comando para obter indicadores por parceiro
Cypress.Commands.add('getIndicatorsByPartner', (status) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const apiBaseUrl = getBaseUrl('api');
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
        const token = getToken(win);
        const apiBaseUrl = getBaseUrl('api');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${apiBaseUrl}/Api/V1/OperationType/Get-All-By-Group-And-Products`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para obter tabela de comissão por ID de operação
Cypress.Commands.add('getAllCommissionTableByIdOperation', (idOperation) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        const apiBaseUrl = getBaseUrl('api');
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
        const token = getToken(win);
        const apiBaseUrl = getBaseUrl('api');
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
        const token = getToken(win);
        const apiBaseUrl = getBaseUrl('api');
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
        const token = getToken(win);
        const apiBaseUrl = getBaseUrl('api');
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
        const token = getToken(win);
        const apiBaseUrl = getBaseUrl('api');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${apiBaseUrl}/Api/V1/Qi/Verify-Tac-Elegible?cpf=${cpf}`,
            headers: headers
        });
    });
});

// Comando para obter todas as configurações de simulação
Cypress.Commands.add('getAllConfigurationSimulation', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/ConfigurationSimulation/Get-All`,
            headers: headers
        });
    });
});

// Comando para obter lista de consultas ativas por registro
Cypress.Commands.add('getListQueryActiveByRegister', (rowIni, rowFim, internalQuery) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/QueryBalanceFgts/Get-List-Query-Active-By-Register?rowIni=${rowIni}&rowFim=${rowFim}&internalQuery=${internalQuery}`,
            headers: headers
        });
    });
});

// Comando para verificar saldo disponível
Cypress.Commands.add('checkAvailableBalance', (cpf, typeQuery) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/Operation/Check-Available-Balance?cpf=${cpf}&typeQuery=${typeQuery}`,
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

// Comando para obter log antigo de acompanhamento por ID de operação
Cypress.Commands.add('getByIdOpLogOldAccompaniment', (idOperation) => {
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

// Comando para obter log de envio de dados por ID de operação
Cypress.Commands.add('getByIdOpLogSendData', (idOperation) => {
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

// Comando para obter dados de portabilidade por ID de operação
Cypress.Commands.add('getPortabilityDataOperationById', (idOperation) => {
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

// Comando para simular FGTS
Cypress.Commands.add('simulationFgts', (cpf, idTabela, idTypeOperation, bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Operation/Simulation-FGTS?cpf=${cpf}&idTabela=${idTabela}&idTypeOperation=${idTypeOperation}`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para obter todos os sub-status por ID de status genérico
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

// Comando para obter operação de parceiro por ID
Cypress.Commands.add('getOperationPartenerById', (idOperation) => {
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

// Comando para cancelar operação
Cypress.Commands.add('cancelOperation', (idOperation, idStatus, reason) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'DELETE',
            url: `${nemesysUrl}/Api/V1/Operation/Cancel-Operation?IdOperation=${idOperation}&IdStatus=${idStatus}&reason=${reason || ''}`,
            headers: headers
        });
    });
});

// Comando para obter todos os tipos de produto
Cypress.Commands.add('getAllProductType', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/ProductType/Get-All`,
            headers: headers
        });
    });
});

// Comando para obter parcelas de saldo FGTS por ID de consulta
Cypress.Commands.add('getInstallmentBalanceFgtsByIdQuery', (queryId) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/InstallmentBalanceFgts/Get-By-Id-Query?queryId=${queryId}`,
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

// Comando para obter operações de acompanhamento por filtro
Cypress.Commands.add('getOperationsAccompanimentByFilter', (bodyJson) => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'POST',
            url: `${nemesysUrl}/Api/V1/Operation/Get-Operations-Accompaniment-By-Filter`,
            body: bodyJson,
            headers: headers
        });
    });
});

// Comando para obter todas as tabelas de comissão de Corban para parceiro
Cypress.Commands.add('getAllCommissionTableCorbanToPartner', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/CommissionTableCorban/Get-All-To-Partner`,
            headers: headers
        });
    });
});

// Comando para obter todos os status de operação
Cypress.Commands.add('getAllOperationStatus', () => {
    return cy.window().then((win) => {
        const token = getToken(win);
        
        const nemesysUrl = getBaseUrl('nemesys');
        const headers = getDefaultHeaders(token);
        
        return cy.api({
            method: 'GET',
            url: `${nemesysUrl}/Api/V1/OperationStatus/Get-All`,
            headers: headers
        });
    });
});
