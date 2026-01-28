/// <reference types="cypress" />

describe('Testes de API - Port + Refin - Normal [@Prod] [@Hml]', () => {

    beforeEach(() => {
        const tag = Cypress.env('CYPRESS_TAG') || 'Prod';
        if (tag === 'Hml') {
            cy.loginInssHml();
        } else {
            cy.loginFgts();
        }
    });

    it('Deve fazer login e gerar token com sucesso', () => {
        cy.loginFgts().then((token) => {
            expect(token).to.not.be.null;
            expect(token).to.not.be.undefined;
        });
    });

    it('Deve obter operações de acompanhamento por filtro', () => {
        const bodyJson = {
            "dataInicioFiltro": "2026-01-19",
            "dataFinalFiltro": "2026-01-19",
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

    it('Deve obter registro por ID encriptado', () => {
        const idEncript = 'ZjVFQVJtdHhSdjc0bjdVMFA1T295Zz09';
        
        cy.getRegisterByIdEncript(idEncript).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os status de operação', () => {
        cy.getAllOperationStatus().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve enviar link de autorização de benefício', () => {
        const bodyJson = {
            "id": 0,
            "cpf": "25587765687",
            "nome": "CAIO SYLLAS DE BENICIO ROCHA",
            "phone": "31998402112",
            "email": "thiagocunha@suspersimplescred.com",
            "kind": null,
            "link": null,
            "status": null,
            "currentUrl": "https://nemesys.nossafintech.com.br"
        };
        
        cy.sendLinkAuthorizationBenefit(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os bancos', () => {
        cy.getAllBanks().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter tipos de operação por grupo e produtos', () => {
        const bodyJson = [2, 4, 5, 6, 7];
        
        cy.getAllByGroupAndProducts(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os tipos de produto', () => {
        cy.getAllProductType().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve realizar contratação online de portabilidade e refinanciamento', () => {
        const bodyJson = {
            "CertifiedAgentCpf": "14249721671",
            "CertifiedAgentName": "EMERSON RODRIGUES",
            "BenefitNumber": 1689647091,
            "UfBenefit": "MG",
            "IdTypeOperation": "68",
            "IdCommissionTable": "994",
            "Register": {
                "Cpf": "25587765687",
                "Name": "CAIO SYLLAS DE BENICIO ROCHA",
                "CellPhone": "61998019660",
                "Email": "thiagocunha@suspersimplescred.com",
                "BirthDate": "1974-08-02T03:00:00.000Z",
                "Gender": "M",
                "NameMother": "LUIZA BEDESCHI ROCHA",
                "MaritalStatus": "P",
                "Rg": "529633333",
                "ExpeditionDate": "2000-01-01T02:00:00.000Z",
                "IssuingAgency": "SSP",
                "ExpeditionUf": "MG",
                "Address": {
                    "ZipCode": "30360010",
                    "Street": "CORONEL ANTONIO GARCIA DE PAIVA 79 AP 60",
                    "Number": "8",
                    "Complement": " ",
                    "District": "SAO BENTO",
                    "City": "BELO HORIZONTE",
                    "Uf": "MG",
                    "Country": "BRASIL",
                    "PublicPlaceType": "Rua"
                },
                "BankAccount": [
                    {
                        "TypeAccount": "COR",
                        "BankId": 47,
                        "BankCode": "033",
                        "Agency": "3472",
                        "DigAgency": "",
                        "Account": "1002157",
                        "DigAccount": "8",
                        "IsDefault": true
                    }
                ]
            },
            "Documents": [
                {
                    "fileName": "rg-teste.jpg",
                    "base64": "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",
                    "type": 501
                }
            ],
            "NumberOfInstallmentsPortability": 42,
            "MonthlyInterestRatePortability": 0.0105586171,
            "NumberOriginContract": "322939020",
            "IspbOriginContract": "59285411",
            "NumberOfInstallmentsRefinancing": 84,
            "LastDueBalancePortability": 10000,
            "FirstDatePortability": "2026-03-19",
            "LastDatePortability": "2029-08-19",
            "BenefitType": 42,
            "InstallmentNumberOriginContract": 84,
            "OpenedInstallmentNumberOriginContract": 42,
            "OverdueInstallmentNumberOriginContract": 0,
            "BenefitState": "MG",
            "InstallmentValuePortability": 300,
            "InstallmentValueRefinancing": 300
        };
        
        cy.onlineHiringPortabilityRefinancing(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todas as tabelas de comissão de Corban para parceiro', () => {
        cy.getAllCommissionTableCorbanToPartner().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter lista de benefícios QI', () => {
        cy.getBenefitListQi().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os sub-status de operação por ID de status genérico', () => {
        cy.getAllSubStatusByIdStatusGeneric().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve adicionar consulta de benefício QI', () => {
        const bodyJson = {
            "registerId": 5674918,
            "Latitude": -19.626891439770798,
            "Longitude": -44.04796943598317,
            "dateTime": "2026-01-19T19:40:02.679Z",
            "ipAddress": "45.6.130.27",
            "signedCpf": "25587765687",
            "signedName": "CAIO SYLLAS DE BENICIO ROCHA",
            "benefitPhone": null,
            "signedEmail": "thiagocunha@supersimplescred.com",
            "dataUser": {
                "sessionId": "aW8wdGt0UmVua3E1WjJKNGp6akVKdz09",
                "dateTime": "2026-01-19T19:40:02.679Z",
                "ipAddress": "45.6.130.27",
                "fingerprint": {
                    "lat": -19.626891439770798,
                    "long": -44.04796943598317,
                    "name": "CAIO SYLLAS DE BENICIO ROCHA",
                    "model": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
                    "LocalHashValue": ""
                }
            },
            "isResponsible": false
        };
        
        cy.addConsultBenefitQi(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter últimos 3 extratos', () => {
        cy.getLast3Statements().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

});
