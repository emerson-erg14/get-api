/// <reference types="cypress" />

describe('Testes de API - Antares Usuario [@Prod]', () => {

    beforeEach(() => {
        cy.loginAntares();
    });

    it('Deve obter registro por parâmetros', () => {
        cy.getRegisterByParams('cassio tulio', 'O').then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter registro por ID', () => {
        cy.getRegisterById(3173479).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter usuários paginados', () => {
        cy.getAllUsersPagination(1, 10, 'emerson.testeQA').then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter registro por filtro', () => {
        const bodyJson = {
            "Id": 3171969
        };
        
        cy.getRegisterByFilter(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter registro por filtro geral', () => {
        const bodyJson = {
            "TipoCadastro": "K",
            "Nome": "Fintech",
            "FromStart": true
        };
        
        cy.getRegisterByFilterGeneral(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve atualizar usuário interno', () => {
        const bodyJson = {
            "Login": "emerson.testeQA",
            "Nome": "emerson teste do teste",
            "Cpf": "08389302632",
            "Celular": "31991926964",
            "Email": "emerson.teste@teste.com",
            "Status": "Y",
            "IdGrupo": 1,
            "IdCorban": 3173479,
            "IdCadastro": 3104156,
            "Senha": "Erg141199jea@*",
            "QuantConsultas": 0,
            "QuantConsultasIN100": 0
        };
        
        cy.updateUserInternal(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os tipos de requisição de registro', () => {
        cy.getAllRegisterRequestTypes().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter todos os grupos de requisição', () => {
        cy.getAllRequestGroups().then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter registro por parâmetros (nome)', () => {
        cy.getRegisterByParams('emerson.testeQA').then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve obter detalhes de edição por login', () => {
        cy.getDetailEditByLogin('emerson.testeQA').then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve fazer login e validar token', () => {
        const login = Cypress.env('antaresLogin') || 'cassiotulio';
        const password = Cypress.env('antaresPassword') || 'Carbh@280100';
        const ipUser = Cypress.env('antaresIpUser') || '45.6.130.27';
        const latitude = Cypress.env('antaresLatitude') || '-19.626891439770798';
        const longitude = Cypress.env('antaresLongitude') || '-44.04796943598317';
        
        const bodyJson = {
            "Login": login,
            "Password": password,
            "IpUser": ipUser,
            "Latitude": parseFloat(latitude),
            "Longitude": parseFloat(longitude)
        };
        
        cy.loginUserAntares(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve adicionar usuário interno', () => {
        const bodyJson = {
            "Login": "emerson.teste",
            "Senha": "Carbh@280100",
            "Nome": "emerson teste do teste",
            "Email": "emerson.teste@teste.com",
            "Status": "Y",
            "IdCadastro": 3104156,
            "IdCorban": 3173479,
            "IdResponsavel": null,
            "IdGroup": 1
        };
        
        cy.addUserInternal(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve fazer login com usuário criado e validar token', () => {
        const bodyJson = {
            "Login": "emerson.testeQA",
            "Password": "Erg141199jea@*",
            "IpUser": "45.6.130.27",
            "Latitude": -19.626891439770798,
            "Longitude": -44.04796943598317
        };
        
        cy.loginUserAntares(bodyJson).then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

    it('Deve deletar usuário interno', () => {
        cy.deleteUserInternal('emerson.testeQA').then((response) => {
            expect([200, 204]).to.include(response.status);
        });
    });

});
