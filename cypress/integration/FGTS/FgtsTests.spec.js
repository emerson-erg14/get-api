/// <reference types="cypress" />

describe('Testes de API - FGTS [@Prod]', () => {

    beforeEach(() => {
        cy.loginFgts();
    });

    it('Deve fazer login e gerar token com sucesso', () => {
        cy.loginFgts().then((token) => {
            expect(token).to.not.be.null;
            expect(token).to.not.be.undefined;
        });
    });

    it('Deve obter indicadores por parceiro com status A', () => {
        cy.getIndicatorsByPartner('A').then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter tipos de operação por grupo e produtos', () => {
        const bodyJson = [1];
        
        cy.getAllByGroupAndProducts(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter tabela de comissão por ID de operação', () => {
        const idOperation = 20;
        
        cy.getAllCommissionTableByIdOperation(idOperation).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter bancos por ID de tipo de operação', () => {
        const idTypeOperation = 20;
        
        cy.getAllBanksByIdTypeOperation(idTypeOperation).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter registro por CPF e Corban', () => {
        const cpf = '10052133648';
        
        cy.getByCpfCorban(cpf).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os bancos', () => {
        cy.getAllBanks().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve verificar TAC elegível por CPF', () => {
        const cpf = '10052133648';
        
        cy.verifyTacElegible(cpf).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todas as configurações de simulação', () => {
        cy.getAllConfigurationSimulation().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter lista de consultas ativas por registro', () => {
        cy.getListQueryActiveByRegister(1, 10, 0).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve verificar saldo disponível', () => {
        cy.checkAvailableBalance('25587765687', 1).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter UnicoCheck por ID de operação', () => {
        cy.getUnicoCheckByIdOperation(3788254).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter documentos de operação por ID', () => {
        const bodyJson = [899, 300, 700];
        cy.getDocumentsOperationById(3788254, bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter log antigo de acompanhamento por ID de operação', () => {
        cy.getByIdOpLogOldAccompaniment(3788254).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter tipo de operação por ID', () => {
        cy.getOperationTypeById(54).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter log de envio de dados por ID de operação', () => {
        cy.getByIdOpLogSendData(3788254).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter dados de portabilidade por ID de operação', () => {
        cy.getPortabilityDataOperationById(3788254).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve simular FGTS', () => {
        const bodyJson = [
            {"due_date": "2027-09-01", "total_amount": 106.88},
            {"due_date": "2029-09-01", "total_amount": 102}
        ];
        cy.simulationFgts('03219934625', 947, 54, bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os sub-status por ID de status genérico', () => {
        cy.getAllSubStatusByIdStatusGeneric().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter operação de parceiro por ID', () => {
        cy.getOperationPartenerById(3788254).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve cancelar operação', () => {
        cy.cancelOperation(3788254, 4, '').then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os tipos de produto', () => {
        cy.getAllProductType().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter parcelas de saldo FGTS por ID de consulta', () => {
        cy.getInstallmentBalanceFgtsByIdQuery(27833884).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter tabelas de portabilidade e refinanciamento', () => {
        cy.getPortabilityRefinancingTables().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter operações de acompanhamento por filtro', () => {
        const bodyJson = {
            "dataInicioFiltro": "2026-01-21",
            "dataFinalFiltro": "2026-01-21",
            "dataInicioRetornoSaldo": null,
            "dataFinalRetornoSaldo": null,
            "listIdStatus": [],
            "listIdSubStatus": [],
            "tipoData": 1,
            "listIdConsultor": [],
            "listIdSupervisor": [],
            "listIdGerente": [],
            "listIdCorban": [],
            "listIdFintech": [],
            "listIdGerenteComercial": [],
            "listaIdRegional": [],
            "pagina": 1,
            "quantidadePorPagina": 10,
            "idOperacao": 0,
            "cpf": "",
            "listIdTipoProduto": [],
            "listIdTabelaComissao": [],
            "dataInicialPrevistaRetornoSaldo": null,
            "dataFinalPrevistaRetornoSaldo": null,
            "dataInicialQuitacao": null,
            "dataFinalQuitacao": null
        };
        cy.getOperationsAccompanimentByFilter(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todas as tabelas de comissão de Corban para parceiro', () => {
        cy.getAllCommissionTableCorbanToPartner().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os status de operação', () => {
        cy.getAllOperationStatus().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

});

