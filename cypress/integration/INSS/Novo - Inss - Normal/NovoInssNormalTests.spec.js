/// <reference types="cypress" />

describe('Testes de API - Novo INSS Normal [@Prod] [@Hml]', () => {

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

    it('Deve cancelar operação', () => {
        const idOperation = 3773874;
        const idStatus = 4;
        const reason = '';
        
        cy.cancelOperation(idOperation, idStatus, reason).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter UnicoCheck por ID de operação', () => {
        const idOperation = 3773874;
        
        cy.getUnicoCheckByIdOperation(idOperation).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter operações de acompanhamento por filtro', () => {
        const bodyJson = {
            "dataInicioFiltro": "2026-01-15",
            "dataFinalFiltro": "2026-01-15",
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

    it('Deve obter registro por CPF e Corban', () => {
        const cpf = '25587765687';
        
        cy.getRegisterByCpfCorban(cpf).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve consultar dados de cliente e benefício Promosys', () => {
        const benefitNumber = '1689647091';
        
        cy.getPromosysConsultaDadosClienteBeneficio(benefitNumber).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os benefícios QI por CPF', () => {
        const cpf = '25587765687';
        
        cy.getAllBenefitsQiByCpf(cpf).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve simular operação INSS dívida QI', () => {
        const cpf = '25587765687';
        const idTypeOperation = 63;
        const idComissionTable = 991;
        const bodyJson = {
            "refinanced_credit_operations": [],
            "ValorLiquido": 10000,
            "Prazo": "84",
            "ValorParcela": 0,
            "Cpf": "25587765687",
            "IdTypeOperation": "63",
            "IdComissionTable": "991",
            "DataNascimento": "1960-01-01T00:00:00.000Z",
            "Genero": "M",
            "InicioBeneficio": "2014-04-16T00:00:00",
            "Entrante": false,
            "NumeroBeneficio": "1689647091"
        };
        
        cy.simulationOperationInssDebtQi(cpf, idTypeOperation, idComissionTable, bodyJson).then((response) => {
            expect([200, 204, 409]).to.include(response.status);
        });
    });

    it('Deve obter todos os tipos de produto', () => {
        cy.getAllProductType().then((response) => {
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

    it('Deve realizar operação online INSS QI', () => {
        const bodyJson = {
            "BenefitId": 2421990,
            "IdTypeOperation": "63",
            "IdCommissionTable": "991",
            "Register": {
                "Cpf": "25587765687",
                "Name": "CAIO SYLLAS DE BENICIO ROCHA",
                "CellPhone": "61998019660",
                "Email": "thiagocunha@3supersimplescred.com",
                "BirthDate": "1960-01-01T03:00:00.000Z",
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
                "BankAccount": [{
                    "TypeAccount": "COR",
                    "BankId": 47,
                    "BankCode": "033",
                    "Agency": "3472",
                    "DigAgency": "",
                    "Account": "1002157",
                    "DigAccount": "8",
                    "IsDefault": true
                }]
            },
            "BenefitNumber": "1689647091",
            "BenefitType": 42,
            "UfBenefit": "MG",
            "InstallmentValue": 250.06,
            "InstallmentAmount": "84",
            "DisbursedAmount": 10000,
            "IssueAmount": 10345.91,
            "AssignmentAmount": 10414.16,
            "MagneticCard": false,
            "CertifiedAgentCpf": "14249721671",
            "CertifiedAgentName": "EMERSON RODRIGUES",
            "Documents": [{
                "fileName": "rg-teste.jpg",
                "base64": "/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSEhUTEBMVFRUXFRcXFRUWFxcVGBcVFRYXFhUWGBUYHSggGBolHRYWITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGBAQGi0lHyUuLS0tLS0tLS0uLS0tLS0tLS0vMSstNystLS0rLS0tLS0tLS0tLS0tLSsvLS0tLS0tLf/AABEIAMkA+wMBIgACEQEDEQH/xAAbAAABBQEBAAAAAAAAAAAAAAAFAAIDBAYBB//EAEQQAAIBAgMECAMECAUDBQEAAAECAAMRBBIhBQYxQRMiUWFxgZGhMrHBFEJy8CMzNFKCstHhB2KSosIVJHNEU7PS8Rb/xAAaAQACAwEBAAAAAAAAAAAAAAAAAQIDBAUG/8QAMREAAgIBAwIDBQgDAQAAAAAAAAECEQMEEiExQQVRYRMUIpGhMnGBscHR8PEVI+EG/9oADAMBAAIRAxEAPwDypq95ExnFE6wiSSLXKUlY2OVo2KMrTosLiSI77YZVikdiJ+1kWvtjRfbTKsUNkfIftZEzViZETHKJxhGkkEnJq2dRzJlxjCQgRpETSfUN0orqWTjWkLVieMjigopEXkk+44GLNOgTjCMburOhzO9M3bI4oUiO+XmOLGOpU2bRQT+eZ5SOGdmsosDwv6/3kZy2o0abC80qbooPgqoFypt3Wb2BlYza4itTP6sWFoNxmFWpxGv7w0P9/CVrNzyb5eEylHdCX4MzoESITwBMmxFEobHyPIjtkuEYD88dZY5cWjDDT7p7JcFR0I4giNmhxuUqCi201HG8C4mllNxwPt2iKM0x6jSSxLcuUQRRRyDUSwxnLRQkMNK2KoW1gBViiigA8CdiikS+hhnI5hGyRS1TFFF"
            }],
            "SimulationId": "17cd981d-e6f5-4a68-8393-f4f3c2ade150",
            "BenefitUf": "MG",
            "refinanced_credit_operations": [],
            "GrantDateBenefit": "2014-04-16T00:00:00.000Z"
        };
        
        cy.onlineInssQi(bodyJson).then((response) => {
            expect([200, 204, 409]).to.include(response.status);
        });
    });

    it('Deve obter todos os sub-status de operação por ID de status genérico', () => {
        cy.getAllSubStatusByIdStatusGeneric().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter tipo de operação por ID', () => {
        const id = 63;
        
        cy.getOperationTypeById(id).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter documentos de operação por ID', () => {
        const idOperation = 3773874;
        const bodyJson = [899, 300, 700];
        
        cy.getDocumentsOperationById(idOperation, bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter dados de portabilidade por ID de operação', () => {
        const idOperation = 3773874;
        
        cy.getPortabilityDataOperationByIdOperation(idOperation).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter operação parceiro por ID', () => {
        const idOperation = 3773874;
        
        cy.getOperationPartenerById(idOperation).then((response) => {
            expect([200, 204, 409]).to.include(response.status);
        });
    });

});
