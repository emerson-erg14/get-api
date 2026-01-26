/// <reference types="cypress" />

describe('Testes de API - Antares Filtros', () => {

    // Gera o token antes de cada teste
    beforeEach(() => {
        cy.loginAntares();
    });

    it('Deve fazer login e gerar token com sucesso', () => {
        cy.loginAntares().then((token) => {
            expect(token).to.not.be.null;
            expect(token).to.not.be.undefined;
            cy.log('Token Antares gerado com sucesso');
            cy.log(`Token para usar no Postman: ${token}`);
        });
    });

    it('Deve obter todas as operações por anti-fraud com PORTABILIDADE', () => {
        const bodyJson = {
            "pag": 1,
            "qtd": 10,
            "cpf": "",
            "numeroOperacao": 0,
            "mesa": 0,
            "status": [],
            "atendente": null,
            "valorLiquidoIni": null,
            "valorLiquidoFim": null,
            "scoreUnicoIni": null,
            "scoreUnicoFim": null,
            "telefoneNominal": 2,
            "idCorban": null,
            "idFintech": null,
            "receita": " ",
            "commissionTable": null,
            "dateIni": null,
            "dateFim": null,
            "dateIniForm": "2026-01-13",
            "dateFimForm": "2026-01-20",
            "substatus": null,
            "type": 3,
            "dataInicioRetornoSaldo": null,
            "dataFinalRetornoSaldo": null
        };
        
        const allowedValues = [
            "PORT + REFIN - NORMAL",
            "PORTABILIDADE - INSS - FP"
        ];
        
        cy.getAllByAntiFraud(bodyJson).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            
            // Validação do campo TipoDescricao
            const jsonData = response.body;
            expect(jsonData).to.have.property("list");
            expect(jsonData.list).to.be.an('array');
            
            // Verifica se há pelo menos um item na lista
            if (jsonData.list.length > 0) {
                // Valida o primeiro item da lista (ou pode validar todos)
                const firstItem = jsonData.list[0];
                expect(firstItem).to.have.property("TipoDescricao");
                expect(allowedValues).to.include(firstItem.TipoDescricao);
            }
            
            cy.log('Operações por anti-fraud obtidas com sucesso');
        });
    });

    it('Deve obter todas as operações por anti-fraud para Analise FGTS', () => {
        const bodyJson = {
            "pag": 1,
            "qtd": 10,
            "cpf": "",
            "numeroOperacao": 0,
            "mesa": 0,
            "status": [],
            "atendente": null,
            "valorLiquidoIni": null,
            "valorLiquidoFim": null,
            "scoreUnicoIni": null,
            "scoreUnicoFim": null,
            "telefoneNominal": 2,
            "idCorban": null,
            "idFintech": null,
            "receita": " ",
            "commissionTable": null,
            "dateIni": null,
            "dateFim": null,
            "dateIniForm": "2026-01-13",
            "dateFimForm": "2026-01-20",
            "substatus": null,
            "type": 1,
            "dataInicioRetornoSaldo": null,
            "dataFinalRetornoSaldo": null
        };
        
        const expectedValue = "SAQUE FGTS BMP - PR";
        
        cy.getAllByAntiFraud(bodyJson).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            
            // Validação do campo TipoDescricao
            const jsonData = response.body;
            expect(jsonData).to.have.property("list");
            expect(jsonData.list).to.be.an('array');
            
            // Verifica se há pelo menos um item na lista
            if (jsonData.list.length > 0) {
                // Valida o primeiro item da lista
                const firstItem = jsonData.list[0];
                expect(firstItem).to.have.property("TipoDescricao");
                expect(firstItem.TipoDescricao).to.eql(expectedValue);
            }
            
            cy.log('Operações por anti-fraud obtidas com sucesso');
        });
    });

    it('Deve obter todas as operações por anti-fraud para INSS', () => {
        const bodyJson = {
            "pag": 1,
            "qtd": 10,
            "cpf": "",
            "numeroOperacao": 0,
            "mesa": 0,
            "status": [],
            "atendente": null,
            "valorLiquidoIni": null,
            "valorLiquidoFim": null,
            "scoreUnicoIni": null,
            "scoreUnicoFim": null,
            "telefoneNominal": 2,
            "idCorban": null,
            "idFintech": null,
            "receita": " ",
            "commissionTable": null,
            "dateIni": null,
            "dateFim": null,
            "dateIniForm": "2026-01-13",
            "dateFimForm": "2026-01-20",
            "substatus": null,
            "type": 2,
            "dataInicioRetornoSaldo": null,
            "dataFinalRetornoSaldo": null
        };
        
        const expectedValue = "AUMENTO SALARIAL NORMAL";
        
        cy.getAllByAntiFraud(bodyJson).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            
            // Validação do campo TipoDescricao
            const jsonData = response.body;
            expect(jsonData).to.have.property("list");
            expect(jsonData.list).to.be.an('array');
            
            // Verifica se há pelo menos um item na lista
            if (jsonData.list.length > 0) {
                // Valida o primeiro item da lista
                const firstItem = jsonData.list[0];
                expect(firstItem).to.have.property("TipoDescricao");
                expect(firstItem.TipoDescricao).to.eql(expectedValue);
            }
            
            cy.log('Operações por anti-fraud obtidas com sucesso');
        });
    });

    it('Deve obter todas as operações por anti-fraud para Credito Privado', () => {
        const bodyJson = {
            "pag": 1,
            "qtd": 10,
            "cpf": "",
            "numeroOperacao": 0,
            "mesa": 0,
            "status": [],
            "atendente": null,
            "valorLiquidoIni": null,
            "valorLiquidoFim": null,
            "scoreUnicoIni": null,
            "scoreUnicoFim": null,
            "telefoneNominal": 2,
            "idCorban": null,
            "idFintech": null,
            "receita": " ",
            "commissionTable": null,
            "dateIni": null,
            "dateFim": null,
            "dateIniForm": "2026-01-13",
            "dateFimForm": "2026-01-20",
            "substatus": null,
            "type": 6,
            "dataInicioRetornoSaldo": null,
            "dataFinalRetornoSaldo": null
        };
        
        const allowedValues = [
            "CLT-QI",
            "CLT-CELCOIN"
        ];
        
        cy.getAllByAntiFraud(bodyJson).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            
            // Validação do campo TipoDescricao
            const jsonData = response.body;
            expect(jsonData).to.have.property("list");
            expect(jsonData.list).to.be.an('array');
            
            // Verifica se há pelo menos um item na lista
            if (jsonData.list.length > 0) {
                // Valida o primeiro item da lista
                const firstItem = jsonData.list[0];
                expect(firstItem).to.have.property("TipoDescricao");
                expect(allowedValues).to.include(firstItem.TipoDescricao);
            }
            
            cy.log('Operações por anti-fraud obtidas com sucesso');
        });
    });

    it('Deve obter todas as operações por anti-fraud para Analise Cartao', () => {
        const bodyJson = {
            "pag": 1,
            "qtd": 10,
            "cpf": "",
            "numeroOperacao": 0,
            "mesa": 0,
            "status": [],
            "atendente": null,
            "valorLiquidoIni": null,
            "valorLiquidoFim": null,
            "scoreUnicoIni": null,
            "scoreUnicoFim": null,
            "telefoneNominal": 2,
            "idCorban": null,
            "idFintech": null,
            "receita": " ",
            "commissionTable": null,
            "dateIni": null,
            "dateFim": null,
            "dateIniForm": "2026-01-13",
            "dateFimForm": "2026-01-20",
            "substatus": null,
            "type": 4,
            "dataInicioRetornoSaldo": null,
            "dataFinalRetornoSaldo": null
        };
        
        const expectedValue = "CARTÃO CONSIGNADO";
        
        cy.getAllByAntiFraud(bodyJson).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            
            // Validação do campo TipoDescricao
            const jsonData = response.body;
            expect(jsonData).to.have.property("list");
            expect(jsonData.list).to.be.an('array');
            
            // Verifica se há pelo menos um item na lista
            if (jsonData.list.length > 0) {
                // Valida o primeiro item da lista
                const firstItem = jsonData.list[0];
                expect(firstItem).to.have.property("TipoDescricao");
                expect(firstItem.TipoDescricao).to.eql(expectedValue);
            }
            
            cy.log('Operações por anti-fraud obtidas com sucesso');
        });
    });

    it('Deve obter operações por anti-fraud Externo', () => {
        const bodyJson = {
            "NumeroOperacao": null,
            "Cpf": null,
            "DataInicioDigitacao": "2025-08-05",
            "DataFimDigitacao": "2026-01-20",
            "Corbans": [],
            "Fintechs": [],
            "Status": [],
            "SubStatus": [],
            "Atendente": null,
            "TipoOperacao": []
        };
        
        const expectedValue = "CARTÃO INSS";
        
        cy.getByExternalAntiFraud(bodyJson).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            
            // Validação do campo TipoOperacao
            const jsonData = response.body;
            expect(jsonData).to.be.an('array');
            
            // Verifica se há pelo menos um item na lista
            if (jsonData.length > 0) {
                // Valida o primeiro item da lista
                const firstItem = jsonData[0];
                expect(firstItem).to.have.property("TipoOperacao");
                expect(firstItem.TipoOperacao).to.eql(expectedValue);
            }
            
            cy.log('Operações por anti-fraud externo obtidas com sucesso');
        });
    });

    it('Deve obter operações de Acompanhamento', () => {
        const bodyJson = {
            "Init": 1,
            "End": 30,
            "DataIni": "2026-01-20",
            "DataFim": "2026-01-20",
            "IdTypeOperation": 0,
            "IdOperacao": 0,
            "Cpf": "",
            "IdStatusOperation": [],
            "IdSubStatusOperation": [],
            "TypeDate": 1,
            "IdRegister": [],
            "IdSupervisor": [],
            "IdGerente": [],
            "IdCorban": [],
            "IdFintech": [],
            "IdGercom": [],
            "IdRegional": [],
            "Pagina": 1,
            "TipoProduto": 0
        };
        
        const expectedValue = "CREDITO CLT";
        
        cy.getOperationsPartenerInternal(bodyJson).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            
            // Validação do campo NomeTabela
            const jsonData = response.body;
            expect(jsonData).to.be.an('array');
            
            // Verifica se há pelo menos um item na lista
            if (jsonData.length > 0) {
                // Busca um item que tenha NomeTabela igual ao valor esperado
                const itemWithExpectedValue = jsonData.find(item => item.NomeTabela === expectedValue);
                expect(itemWithExpectedValue).to.not.be.undefined;
                expect(itemWithExpectedValue).to.have.property("NomeTabela");
                expect(itemWithExpectedValue.NomeTabela).to.eql(expectedValue);
            }
            
            cy.log('Operações de parceiro interno obtidas com sucesso');
        });
    });

});
