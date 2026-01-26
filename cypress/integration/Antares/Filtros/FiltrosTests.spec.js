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

    it('Deve obter todas as operações por anti-fraud', () => {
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
        
        cy.getAllByAntiFraud(bodyJson).then((response) => {
            expect(response.status).to.eql(200);
            expect(response.body).to.not.be.null;
            cy.log('Operações por anti-fraud obtidas com sucesso');
        });
    });

});
