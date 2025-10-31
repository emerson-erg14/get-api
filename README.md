## 🚀 Super Simples - Testes de API com Cypress 🚀

[![Cypress.io](https://img.shields.io/badge/tested%20with-Cypress-04C38E.svg)](https://www.cypress.io/)
[![Azure DevOps](https://img.shields.io/badge/Azure%20DevOps-Pipeline-blue)](https://azure.microsoft.com/en-us/services/devops/)

Projeto de testes automatizados de API para o sistema Super Simples, incluindo validação automática do Swagger.

### 📊 Estatísticas dos Testes
- **Total de cenários**: 14
- **Agreement**: 2 cenários
- **Address**: 5 cenários  
- **Margin**: 2 cenários
- **Indication**: 2 cenários
- **Swagger**: 3 cenários (validação automática)


### ✨ Instalação e Configuração
-----------------------
- Instale o [Node.js](https://nodejs.org/en/download/) versão 18.x ou superior;
- Baixe este repositório ou faça um git clone;
- Abra o diretório do projeto e execute o comando:
    - `npm install`
- Configure as variáveis de ambiente criando um arquivo `.env` na raiz do projeto:
    ```
    APISUPERSIMPLES_USER=seu_usuario
    APISUPERSIMPLES_PASSWORD=sua_senha
    SWAGGER_URL=https://api.nossafintech.com.br/swagger/v1/swagger.json
    ```

### 🚀 Execução dos Testes
-----------------------
- **Interface gráfica**: `npx cypress open`
- **Execução completa com Application Insights**: `npm run test:app-insights`
- **Execução completa**: `npm run test:swagger`
- **Com URL customizada**: `npm run test:swagger:custom https://sua-api.com/swagger.json`
- **Apenas validação do Swagger**: `npx cypress run --spec "cypress/integration/Swagger/SwaggerValidationTests.spec.js"`

**Importante**: A URL do Swagger deve ser configurada no arquivo `.env` com a variável `SWAGGER_URL`


### 🔍 Validação Automática do Swagger
-----------------------
O projeto inclui validação automática do Swagger usando o validator oficial:

- **URL do validator**: `https://validator.swagger.io/validator/debug?url=`
- **URL padrão**: `https://api.nossafintech.com.br/swagger/v1/swagger.json`
- **3 tipos de teste**:
  - Validação estrita (falha se houver erros)
  - Validação informativa (apenas reporta problemas)
  - URL customizada configurável

### 📊 Application Insights Integration
-----------------------
O projeto está integrado com Azure Application Insights para monitoramento e análise dos resultados:

- **Envio Automático**: Resultados são enviados automaticamente após cada teste
- **Eventos Customizados**: 
  - `CypressTestResult`: Dados de cada teste individual
  - `CypressTestSuiteResult`: Dados de cada suite de testes
- **Métricas Incluídas**: Duração, taxa de sucesso, erros, timestamps
- **Configuração**: Cadeia de conexão configurada no código
- **Pipeline**: Integrado no Azure DevOps para execução automática

### 🏗️ Azure DevOps Pipeline (OTIMIZADO)
-----------------------
Pipeline configurado em `.azurepipelines/azure-pipelines.yml`:

- **Execução automática** em branches `main`, `master`, `develop`
- **12 cenários** executados e reportados corretamente
- **Application Insights** integrado para monitoramento
- **Otimizações de performance**:
  - Cache do npm para builds mais rápidos
  - Timeouts otimizados (10-15s)
  - Videos desabilitados para economizar tempo
  - `npm ci` com flags de otimização
- **Relatórios detalhados** com screenshots
- **Artefatos** disponíveis para download

### ⚙️ Arquitetura do projeto
-----------------------

```
super-simples-tests/
  ├─  .azurepipelines/
  │   └── azure-pipelines.yml
  ├─  cypress/
  │        │
  │        ├── fixtures/
  │        │   ├── produtos/
  │        │   └── token/
  │        │
  │        ├── integration/
  │        │   ├── Address/
  │        │   ├── Agreement/
  │        │   ├── Margin/
  │        │   └── Swagger/
  │        │
  │        ├── plugins/
  │        │   ├── index.js
  │        │   └── legacy-index.js
  │        │
  │        ├── results/
  │        │   └── test-results.xml
  │        │
  │        ├── support/
  │        │   ├── apiGeneralCommands.js
  │        │   ├── apiAddressCommands.js
  │        │   ├── apiAgreementCommands.js
  │        │   └── apiMarginCommands.js
  │        │
  │        ├── screenshots/
  │        └── videos/
  │ 
  ├── scripts/
  │   ├── run-tests.js
  │   └── run-tests-with-swagger.js
  ├── cypress.config.js
  ├── cypress.json
  ├── package.json
  └── README.md
```

### 📜 Scripts Disponíveis
-----------------------
- `npm run test` - Executa todos os testes
- `npm run test:headless` - Executa testes em modo headless
- `npm run test:swagger` - Executa testes com validação do Swagger
- `npm run test:swagger:custom` - Executa com URL customizada do Swagger
- `npm run cy:open` - Abre interface gráfica do Cypress
- `npm run cy:verify` - Verifica instalação do Cypress

### 🔧 Configuração do Pipeline
-----------------------
Para configurar o pipeline no Azure DevOps:

1. **Variáveis de Pipeline**:
   - `APISUPERSIMPLES_USER` - Usuário da API
   - `APISUPERSIMPLES_PASSWORD` - Senha da API

2. **Variáveis Opcionais**:
   - `SWAGGER_URL` - URL customizada do Swagger (padrão: https://api.nossafintech.com.br/swagger/v1/swagger.json)
   - Pode ser sobrescrita via variáveis de pipeline no Azure DevOps

3. **Execução Manual**:
   - No Azure DevOps, configure a variável `SWAGGER_URL` nas configurações do pipeline para usar uma URL customizada

---------------------------------------
## 🔍 Camadas da arquitetura

 - **fixtures:** arquivos para massa de dados estática para os testes (JSON, CSV, PNG);
 - **integration:** arquivos de testes separados em categorias/módulos da API. Extensão *.spec.js;
 - **plugins:** plugins utilizados na solução (index.js, legacy-index.js);
 - **results:** diretório com relatórios XML dos testes;
 - **support:** camada com comandos Cypress customizados:
    - Mapeamento das requisições para reuso em diferentes testes
    - Comandos específicos por módulo (Address, Agreement, Margin)
    - Comando de validação do Swagger
 - **screenshots:** capturas de tela dos testes que falharam;
 - **videos:** gravação das execuções dos testes;
 - **scripts:** scripts para execução dos testes com diferentes configurações;


### 💡 Features
-----------------------
<details><summary><i>Requests como commands</i></summary>
Cada endpoint é mapeado com a sua estrutura (headers, parâmetros, método, endpoint, cookies) no Cypress commands para focarmos em reuso. Os arquivos de mapeamento de requisições podem ser feitos por módulo/categoria.
Exemplo:

![Exemplo requisição](https://i.imgur.com/ctY5Zkv.png)

No exemplo vemos o mapeamento do endpoint Produtos para ser usado por todos os testes de API que desejam utiliza-lo.
Para criar um teste com esta requisição basta utilizar o command referente e passar o(s) parametro(s):

```js
    it('Produtos - Buscar Produto Inexistente', ()=>{
        cy.getProdutos('nome=9dj9128dh12h89')
            .then(response =>{
            expect(response.status).to.equal(200)
            expect(response.body.quantidade).to.equal(0)
        })
    })
```

</details>

<details><summary><i>Testes isolados e e2e</i></summary>
Testes de requisição de maneira isolada para validar parâmetros válidos, inválidos, status code estão presentes nesta arquitetura:

```js
    it('Produtos - Excluir Produto Inexistente',()=>{

        cy.deleteProdutos("xxx", true)
            .then(response =>{
                expect(response.status).to.equal(200)
                expect(response.body.message).to.eq("Nenhum registro excluído")
            })            
    })
```

Testes de múltiplas requisições (e2e) podem ser feitos com esta arquitetura, veja exemplo de um teste para Deletar um Produto (produto é criado durante o teste):

```js
it('Produtos - Excluir Produto Existente',()=>{

    const produto ={
        nome: faker.random.uuid(),
        preco: faker.random.number(),
        descricao: "Mouse bom",
        quantidade: "5"
        }

    cy.postProdutos(produto)
        .then(response =>{
        expect(response.status).to.equal(201)
        expect(response.body.message).to.equal("Cadastro realizado com sucesso")
        let _id = response.body._id

            cy.deleteProdutos(_id, true)
                .then(respDelete =>{
                    expect(respDelete.status).to.equal(200)
                    expect(respDelete.body.message).to.eq("Registro excluído com sucesso")
                })   

                cy.getProdutos('_id='+_id)
                .then(respGet =>{
                    expect(respGet.status).to.equal(200)
                    expect(respGet.body.quantidade).to.equal(0)
                })              
            })
    })
```
</details>

<details><summary><i>Testes de exceção de status code (4xx e 5xx)</i></summary>

Para testes de exceção de status code (client side [4xx] or server side [5xx]) precisamos incluir um parâmetro [failOnStatusCode](https://docs.cypress.io/api/commands/request.html#Arguments) na requisição com valor false.

Vide exemplo de mapeamento de requisição:

```js
Cypress.Commands.add('deleteProdutos', (productId, failStatusCode) =>{
    cy.api({
        method: 'DELETE',
        url: '/produtos/'+productId,
        headers: {  Authorization : localStorage.getItem('token') },
        failOnStatusCode: failStatusCode
    })
})
```

Vide exemplo de teste "forçando" um erro para validar o statuscode e response body:

```js
    it('Produtos - Excluir Produto token expirado',()=>{
        localStorage.setItem('token', "token erradinho")

        cy.deleteProdutos("xxx", false)
            .then(response =>{
                expect(response.status).to.equal(401)
                expect(response.body.message).to.eq("Token de acesso ausente, inválido, expirado ou usuário do token não existe mais")
            })            
    })
```

</details>

<details><summary><i>Mock de dados</i></summary>

[Biblioteca Faker](https://github.com/marak/Faker.js/) para mock de dados. 
Vide [exemplos de dados](https://github.com/marak/Faker.js/#api-methods) que podem ser mascarados.

</details>

<details><summary><i>Data Driven Testing</i></summary>

A arte de reaproveitar o mesmo teste com o mesmo fluxo e asserção variando somente a massa de teste proveniente de dados estáticos ou arquivos (*.csv, *.json, *.xlsx), chamamos de Data Driven Testing ([leia mais sobre](https://medium.com/@saymowan/data-driven-testing-ddt-e-o-reaproveitamento-dos-testes-automatizados-8c8d67cc211c)), na arquitetura temos o uso de um arquivo json (JArray) para a massa de testes:

```json
[
    {
        "nome": "Mouse Gamer Adamantiun Shinigami Usb",
        "preco": 98,
        "descricao": "Mouses para Jogos",
        "quantidade": 12
    },
    {
        "nome": "Monitor Gamer AOC Agon 32'' Curvo 165Hz",
        "preco": 269,
        "descricao": "Monitores Gamer",
        "quantidade": 45
    },
    {
        "nome": "Kit 3 Roteadores Gigabit Wifi TP-Link Rede Mesh AC1200",
        "preco": 189,
        "descricao": "Dispositivos de Conexão em Rede",
        "quantidade": 78
    }
]
```

O mesmo teste é criado N vezes através do arquivo json:

```js
const produtos = require('../../fixtures/Produtos/produtosList.json')
const faker = require('faker')

  //JArray (produtoList.json) com cada objeto a ser cadastrado
  produtos.forEach(produto => {
  it('Produtos - Cadastrar Produto DDT',()=>{

      let expectedStatusCode = 201;
      let expectedSuccessMessage = "Cadastro realizado com sucesso";

      const produtoTestData ={
          "nome": produto.nome + "-" + faker.random.number(),
          "preco": produto.preco,
          "descricao": produto.descricao,
          "quantidade": produto.quantidade
        }

      cy.postProdutos(produtoTestData)
          .then(response =>{
          expect(response.status).to.equal(expectedStatusCode)
          expect(response.body.message).to.equal(expectedSuccessMessage)            
      })
  })
})
```


</details>

<details><summary><i>Mocha report customizado</i></summary>

Em desenvolvimento

</details>

<details><summary><i>Chai: asserção status code e response body</i></summary>

Podemos validar de diversas formas os dados retornados no response (body, cookies, headers, status code), vide exemplos que podem ser aplicados: [clique aqui](https://docs.cypress.io/guides/references/assertions.html#BDD-Assertions).

Exemplo de assertiva de status code e parâmetro "message" do response body com o método "to.equal":

```js
    expect(response.status).to.equal(expectedStatusCode)
    expect(response.body.message).to.equal(expectedSuccessMessage)            
```

</details>


<details><summary><i>Orquestração de métodos</i></summary>

A organização dos métodos que devem ser executados antes ou depois dos testes ou bateria pode ser feito através de méetodos nativos do Cypress, [clique aqui para detalhes](https://docs.cypress.io/guides/core-concepts/writing-and-organizing-tests.html#Hooks).

Um exemplo comum para testes de API é a geração de token de acesso a cada teste, veja exemplo abaixo do método que é executado antes de cada teste para garantir o acesso dos recursos com o token correto:

```js
    beforeEach(() => {
        cy.generateTokenAsAdmin()
    })
```

Neste caso, o Token é gerado como admin e usamos a Request as Command (../support/apiGeneralCommands.js), veja a requisição mapeada e já enviando o token para o storage para ser usado por todos os testes no header:

```js
Cypress.Commands.add('generateTokenAsAdmin', () =>{
    cy.api({
        method: 'POST',
        url: '/login',
        body: {
            "email": "fulano@qa.com",
            "password": "teste"
          }
    })
    .then(response =>{
        expect(response.status).to.eql(200)
        localStorage.setItem('token', response.body.authorization)
        expect(localStorage.getItem('token')).not.null
        cy.log(localStorage.getItem('token'))
    })      
})
```

</details>


<details><summary><i>Arquivo de configuração</i></summary>

Recurso nativo do Cypress através do arquivo cypress.json. [Vide documentação oficial](https://docs.cypress.io/guides/references/configuration.html#Options).
</details>

<details><summary><i>Variáveis globais por ambiente</i></summary>

Para modificar suas variáveis globais por ambiente temos uma pasta criada "cypress/environmentsConfig" com dois possíveis ambientes "Prod" e "Qa" representados pelos arquivos exampleProd.json e exampleQa.json respectivamente.

Foi feita a inclusão de um plugin (/cypress/plugins/index.js) através do método "getConfigurationByFile()" onde podemos alterar o ambiente ao executar pela linha de comando incluindo qual ambiente se deseja:

```
npx cypress run --env configfile=exampleProd
```

</details>


<details><summary><i>Geração e uso de token</i></summary>

Vide feature "Orquestração de métodos" para entender como o Token é gerado/orquestrado. Para o uso basta incluir o header na Request as Command e incluir o item do localStorage "token":

```js
Cypress.Commands.add('postProdutos', bodyJson =>{
    cy.api({
        method: 'POST',
        url: '/produtos',
        body: bodyJson,
        headers: {  Authorization : localStorage.getItem('token') }})
})
```

</details>

<details><summary><i>Parametros via Json, QueryString e Path</i></summary>

### Path

Exemplo de uso de parâmetro Path com a requisição Delete Produtos:

![Delete Produtos ServeRest](https://i.imgur.com/yQVpCwt.png)

Ao mapear a requisição (Request as Command) incluímos o parâmetro junto ao request service (parâmetro url):

```js
Cypress.Commands.add('deleteProdutos', (productId, failStatusCode) =>{
    cy.api({
        method: 'DELETE',
        url: '/produtos/'+productId,
        headers: {  Authorization : localStorage.getItem('token') },
        failOnStatusCode: failStatusCode
    })
})

```

### QueryString

Exemplo de uso de parâmetro QueryString com a requisição Get Produtos:

![Get Produtos ServeRest](https://i.imgur.com/0x8pzuC.png)

Ao mapear a requisição (Request as Command) incluímos o parâmetro junto ao request service (parâmetro url) devendo ser informado quais parâmetros concatenados na camada de testes (integration):

```js
Cypress.Commands.add('getProdutos', queryString =>{
    cy.api({
        method: 'GET',
        url: '/produtos?'+ queryString})
})
```

Este recurso ainda está em pesquisa para ser otimizado.

### Json

Exemplo de uso de parâmetro Json com a requisição Post Produtos:

![Post Produtos ServeRest](https://i.imgur.com/jNS8H3t.png)

Neste caso temos um json de envio, com os seguintes parâmetros:

```json
{
  "nome": "nome",
  "preco": "1",
  "descricao": "descricao",
  "quantidade": "1"
}
```

Ao mapear a requisição (Request as Command) incluímos o parâmetro "body" com nossa estrutura de json "jsonBody". Nossos dados virão da camada de testes (integration):

```js
Cypress.Commands.add('postProdutos', jsonBody =>{
    cy.api({
        method: 'POST',
        url: '/produtos',
        body: jsonBody,
        headers: {  Authorization : localStorage.getItem('token') }}) // header de autenticação
})
```

Camada de teste com o envio dos dados no teste, video a constante "produto" com os dados mockados:

```js
    it('Produtos - Cadastrar Produto',()=>{

        const produto ={
            "nome": faker.random.uuid(),
            "preco": faker.random.number(),
            "descricao": "Mouse bom",
            "quantidade": "5"
          }

        cy.postProdutos(produto)
            .then(response =>{
            expect(response.status).to.equal(201)
            expect(response.body.message).to.equal("Cadastro realizado com sucesso")            
        })
    })
})
```

</details>

<details><summary><i>Validação Automática do Swagger</i></summary>

O projeto inclui validação automática do Swagger usando o validator oficial do Swagger.io:

```javascript
// Comando personalizado para validar Swagger
cy.validateSwagger('https://api.exemplo.com/swagger.json');
```

**Como funciona:**
- Faz requisição para: `https://validator.swagger.io/validator/debug?url=`
- Verifica se há erros no campo `messages` do JSON de resposta
- Falha o teste se encontrar problemas no Swagger

**Tipos de teste:**
1. **Validação Estrita**: Falha se houver erros
2. **Validação Informativa**: Apenas reporta problemas sem falhar
3. **URL Customizada**: Configurável via parâmetro

**Exemplo de uso:**
```javascript
it('Deve validar o Swagger da API', () => {
    const swaggerUrl = Cypress.env('swaggerUrl') || 'https://api.nossafintech.com.br/swagger/v1/swagger.json';
    
    cy.validateSwagger(swaggerUrl).then((response) => {
        expect(response).to.not.be.null;
        cy.log('✅ Swagger validation completed successfully');
    });
});
```

</details>

<details><summary><i>Pipeline Azure DevOps</i></summary>

Pipeline configurado para execução automática com relatórios precisos:

**Características:**
- Execução em branches: `main`, `master`, `develop`
- Contagem correta de 12 cenários
- Parâmetro opcional para URL do Swagger
- Relatórios detalhados com screenshots e videos
- Artefatos disponíveis para download

**Configuração:**
```yaml
variables:
  SWAGGER_URL: 'https://api.nossafintech.com.br/swagger/v1/swagger.json'
```

**Resultados:**
- Relatório XML para integração com Azure Test Plans
- Screenshots dos testes que falharam
- Logs detalhados dos problemas encontrados

**Otimizações de Performance:**
- ⚡ Cache do npm reduz tempo de instalação
- ⚡ Timeouts otimizados (10-15s vs 30s padrão)
- ⚡ Videos desabilitados (economiza ~50% do tempo)
- ⚡ `npm ci` com flags de otimização
- ⚡ Execução sequencial otimizada

</details>

