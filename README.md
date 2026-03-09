## 🚀 Super Simples - Testes de API com Cypress 🚀

[![Cypress.io](https://img.shields.io/badge/tested%20with-Cypress-04C38E.svg)](https://www.cypress.io/)
[![Azure DevOps](https://img.shields.io/badge/Azure%20DevOps-Pipeline-blue)](https://azure.microsoft.com/en-us/services/devops/)

Projeto de testes automatizados de API para o sistema Super Simples, incluindo validação automática do Swagger e integração com Azure Application Insights.

### 📊 Estatísticas dos Testes
- **Total de cenários**: 120+ testes
- **Módulos testados**:
  - **INSS**: Novo INSS Normal, Portabilidade + Refinanciamento, Simulação Novo Port, Aumento Salarial
  - **FGTS**: Testes completos de operações FGTS
  - **Crédito Privado**: Digitação Crédito Novo, Limpeza de CPF
  - **Antares**: Filtros, Usuário
  - **Auto Contratação**: Testes de contratação automática
  - **Lista Indicações**: Testes de indicações
  - **Outros**: Testes que não se encaixam nos outros fluxos específicos

### ✨ Instalação e Configuração
-----------------------
- Instale o [Node.js](https://nodejs.org/en/download/) versão 20.x ou superior;
- Baixe este repositório ou faça um git clone;
- Abra o diretório do projeto e execute o comando:
    - `npm install`
- Configure as variáveis de ambiente criando um arquivo `.env` na raiz do projeto:
    ```
    APISUPERSIMPLES_USER=seu_usuario
    APISUPERSIMPLES_PASSWORD=sua_senha
    SWAGGER_URL=https://api.nossafintech.com.br/swagger/v1/swagger.json
    NEMESYS_URL_PROD=https://nemesys.nossafintech.com.br/api
    NEMESYS_URL_HML=https://nemesys.hml.nossafintech.com.br/api
    ANTARES_URL_PROD=https://antares.fintechdocorban.com.br/api
    ```

### 🚀 Execução dos Testes
-----------------------
- **Interface gráfica**: `npx cypress open`
- **Execução completa (Prod)**: `npm run test:prod`
- **Execução INSS (Prod)**: `npm run test:inss:prod`
- **Execução INSS (Hml)**: `npm run test:inss:hml`
- **Execução completa (Hml)**: `npm run test:hml`
- **Execução completa com Application Insights**: `npm run test:app-insights`
- **Execução completa com Swagger**: `npm run test:swagger`
- **Com URL customizada**: `npm run test:swagger:custom https://sua-api.com/swagger.json`

**Importante**: A URL do Swagger deve ser configurada no arquivo `.env` com a variável `SWAGGER_URL`

### 🏷️ Sistema de Tags e Ambientes
----------------------- 
O projeto utiliza um sistema de tags para filtrar e executar testes por ambiente:

- **Tag `@Prod`**: Testes para ambiente de Produção
- **Tag `@Hml`**: Testes para ambiente de Homologação
- **Variável `CYPRESS_TAG`**: Controla qual ambiente será testado
- **Filtro dinâmico**: Os testes são filtrados automaticamente baseado na tag configurada

**Exemplo de uso:**
```javascript
describe('Testes de API - INSS [@Prod] [@Hml]', () => {
    it('Deve realizar operação', () => {
        // Teste será executado apenas se CYPRESS_TAG for 'Prod' ou 'Hml'
    });
});
```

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

### 🏗️ Azure DevOps Pipeline
-----------------------
Pipeline configurado em `.azurepipelines/azure-pipelines.yml`:

**Características principais:**
- **Seleção de Ambiente**: Parâmetro para escolher entre `Prod` ou `Hml` durante a execução manual
- **Execução automática** em branches `main`, `master`, `develop`
- **120+ cenários** executados e reportados corretamente
- **Application Insights** integrado para monitoramento
- **JUnit Reporter**: Geração de relatórios XML para integração com Azure Test Plans

**Otimizações de performance:**
- ⚡ Cache do npm para builds mais rápidos
- ⚡ Timeouts otimizados (30s defaultCommandTimeout, 60s requestTimeout)
- ⚡ Videos desabilitados para economizar tempo
- ⚡ `npm ci` com flags de otimização
- ⚡ Retries configurados para testes instáveis

**Relatórios detalhados:**
- Screenshots dos testes que falharam
- Artefatos disponíveis para download
- Relatórios XML para integração com Azure Test Plans

**Como usar:**
1. Ao executar o pipeline manualmente, você pode escolher o ambiente (`Prod` ou `Hml`)
2. O pipeline automaticamente configura a variável `CYPRESS_TAG` baseado na seleção
3. Os testes são filtrados e executados apenas para o ambiente selecionado

### 📋 Endpoints e Testes Detalhados
----------------------- 

#### 🔵 **Módulo INSS**

##### **Novo INSS Normal** (`cypress/integration/INSS/Novo - Inss - Normal/NovoInssNormalTests.spec.js`)
**Tags:** `@Prod`, `@Hml`

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Login e gerar token | `/Api/V1/User/Login` | POST | Valida autenticação e geração de token |
| Cancelar operação | `/Api/V1/Operation/Cancel-Operation` | DELETE | Cancela uma operação por ID |
| Obter UnicoCheck por ID | `/Api/V1/UnicoCheck/Get-By-IdOperation` | GET | Busca dados do UnicoCheck |
| Obter operações por filtro | `/Api/V1/Operation/Get-Operations-Accompaniment-By-Filter` | POST | Lista operações com filtros avançados |
| Obter registro por CPF | `/Api/V1/Register/Get-By-Cpf-Corban/{cpf}` | GET | Busca registro do cliente por CPF |
| Consultar Promosys | `/Api/V1/Promosys/Consulta-Dados-Cliente-Beneficio/{benefitNumber}` | GET | Consulta dados do cliente e benefício |
| Obter benefícios QI por CPF | `/Api/V1/Qi/Get-All-Benefits-By-Cpf/{cpf}` | GET | Lista todos os benefícios QI do cliente |
| Simular operação INSS dívida QI | `/Api/V1/Qi/Simulation-Operation-Inss-Debt` | POST | Simula operação de dívida INSS (aceita 409) |
| Operação online INSS QI | `/Api/V1/Qi/Online-Inss` | POST | Realiza contratação online INSS QI (aceita 409) |
| Obter operação parceiro por ID | `/Api/V1/Operation/Get-Operation-Partener-By-Id/{idOperation}` | GET | Busca dados da operação do parceiro (aceita 409) |

##### **Portabilidade + Refinanciamento** (`cypress/integration/INSS/Port + Refin + Normal/PortRefinNormalTests.spec.js`)
**Tags:** `@Prod`, `@Hml`

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Login e gerar token | `/Api/V1/User/Login` | POST | Autenticação e geração de token |
| Obter operações por filtro | `/Api/V1/Operation/Get-Operations-Accompaniment-By-Filter` | POST | Lista operações com filtros avançados |
| Obter tabelas portabilidade/refinanciamento | `/Api/V1/CommissionTable/Get-Portability-Refinancing-Tables` | GET | Lista tabelas de comissão disponíveis |
| Contratação online portabilidade/refinanciamento | `/Api/V1/Qi/Online-Hiring-Portability-Refinancing` | POST | Realiza contratação com portabilidade e refinanciamento (timeout: 100s, aceita 409) |

##### **Simulação Novo Port** (`cypress/integration/INSS/Simulacao Novo Port/SimulacaoNovoPortTests.spec.js`)
**Tags:** `@Prod`, `@Hml`

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Login e gerar token | `/Api/V1/User/Login` | POST | Autenticação e geração de token |
| Listar tabelas comissão INSS QI (ID 68) | `/Api/V1/Qi/List-Table-Comission-Inss/68` | GET | Lista tabelas de comissão para ID 68 |
| Listar tabelas comissão INSS QI (ID 63) | `/Api/V1/Qi/List-Table-Comission-Inss/63` | GET | Lista tabelas de comissão para ID 63 |
| Simular por desembolso INSS Novo | `/Api/V1/Qi/Simulate-By-Disbursement-Inss-Novo` | POST | Simula operação baseada em valor de desembolso |

##### **Aumento Salarial** (`cypress/integration/INSS/Aumento Salarial/AumentoSalarialTests.spec.js`)
**Tags:** `@Prod`, `@Hml`

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Listar tabelas comissão INSS QI | `/Api/V1/Qi/List-Table-Comission-Inss/{id}` | GET | Lista tabelas de comissão para INSS QI (aceita 409) |
| Realizar operação online INSS QI | `/Api/V1/Qi/Online-Inss` | POST | Realiza contratação de aumento salarial (aceita 409) |

#### 🟢 **Módulo FGTS** (`cypress/integration/FGTS/FgtsTests.spec.js`)
**Tags:** `@Prod`

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Login e gerar token | `/Api/V1/User/Login` | POST | Autenticação e geração de token |
| Obter indicadores por parceiro | `/Api/V1/Register/Get-Indicators-By-Partner` | GET | Lista indicadores do parceiro por status |
| Obter tipos operação por grupo | `/Api/V1/OperationType/Get-All-By-Group-And-Products` | POST | Lista tipos de operação filtrados por grupo |
| Obter tabela comissão por operação | `/Api/V1/Operation/Get-All-Commission-Table-By-Id-Operation/{idOperation}` | GET | Busca tabelas de comissão da operação |
| Obter bancos por tipo operação | `/Api/V1/Bank/Get-All-By-Id-Type-Operation` | GET | Lista bancos disponíveis para o tipo de operação |
| Obter registro por CPF | `/Api/V1/Register/Get-By-Cpf-Corban/{cpf}` | GET | Busca dados do registro por CPF |
| Obter todos os bancos | `/Api/V1/Bank/Get-All` | GET | Lista todos os bancos cadastrados |
| Verificar TAC elegível | `/Api/V1/Qi/Verify-Tac-Elegible` | GET | Verifica se CPF é elegível para TAC |
| Obter configurações simulação | `/Api/V1/ConfigurationSimulation/Get-All` | GET | Lista todas as configurações de simulação |
| Lista consultas ativas | `/Api/V1/QueryBalanceFgts/Get-List-Query-Active-By-Register` | GET | Lista consultas ativas do registro |
| Verificar saldo disponível | `/Api/V1/Operation/Check-Available-Balance` | GET | Verifica saldo disponível para operação |
| Obter UnicoCheck por operação | `/Api/V1/UnicoCheck/Get-By-IdOperation` | GET | Busca dados do UnicoCheck |
| Obter documentos operação | `/Api/V1/Operation/Get-Documents-Operation-By-Id` | POST | Lista documentos da operação |
| Obter log antigo acompanhamento | `/Api/V1/Operation/Get-By-Id-Op-Log-Old-Accompaniment/{idOperation}` | GET | Busca histórico antigo de acompanhamento |
| Obter tipo operação por ID | `/Api/V1/OperationType/Get-By-Id/{id}` | GET | Busca detalhes do tipo de operação |
| Obter log envio dados | `/Api/V1/Operation/Get-By-Id-Op-Log-Send-Data/{idOperation}` | GET | Busca log de envio de dados |
| Obter dados portabilidade | `/Api/V1/PortabilityDataOperation/Get-By-Id-Operation/{idOperation}` | GET | Busca dados de portabilidade da operação |
| Simular FGTS | `/Api/V1/Operation/Simulation-FGTS` | POST | Simula operação FGTS |
| Obter sub-status por status genérico | `/Api/V1/OperationSubStatus/Get-All-SubStatus-By-Id-Status-Generic` | GET | Lista sub-status disponíveis |
| Obter operação parceiro por ID | `/Api/V1/Operation/Get-Operation-Partener-By-Id/{idOperation}` | GET | Busca dados da operação do parceiro |
| Cancelar operação | `/Api/V1/Operation/Cancel-Operation` | DELETE | Cancela uma operação |
| Obter tipos de produto | `/Api/V1/ProductType/Get-All` | GET | Lista todos os tipos de produto |
| Obter parcelas saldo FGTS | `/Api/V1/InstallmentBalanceFgts/Get-By-Id-Query` | GET | Busca parcelas do saldo FGTS |
| Obter tabelas portabilidade/refinanciamento | `/Api/V1/CommissionTable/Get-Portability-Refinancing-Tables` | GET | Lista tabelas de portabilidade e refinanciamento |
| Obter operações por filtro | `/Api/V1/Operation/Get-Operations-Accompaniment-By-Filter` | POST | Lista operações com filtros |
| Obter tabelas comissão Corban | `/Api/V1/CommissionTableCorban/Get-All-To-Partner` | GET | Lista tabelas de comissão do Corban |
| Obter todos status operação | `/Api/V1/OperationStatus/Get-All` | GET | Lista todos os status de operação disponíveis |

#### 🟡 **Módulo Crédito Privado**

##### **Digitação Crédito Novo** (`cypress/integration/Credito Privado/Digitacao Credito Novo/DigitacaoCreditoNovoTests.spec.js`)
**Tags:** `@Prod`

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Enviar link autorização crédito privado | `/Api/V1/Celcoin/Send-Link-Authorization-Private-Credit` | POST | Envia link de autorização para crédito privado |
| Obter consulta relação emprego Celcoin | `/Api/V1/Celcoin/Get-Consult-Employment-Relationship-By-IdConsultor` | GET | Busca consultas de relação de emprego |
| Obter consulta relação emprego QI | `/Api/V1/Qi/Get-Consult-Employment-Relationship-By-IdConsultor` | GET | Busca consultas QI de relação de emprego |
| Obter registro por ID encriptado | `/Api/V1/Register/Get-By-Id-Encript/{idEncript}` | GET | Busca registro usando ID encriptado (requer xApiKey) |
| Consultar vínculos trabalhador Celcoin | `/Api/V1/Celcoin/Consult-Bonds-Worker` | POST | Consulta vínculos trabalhistas (requer xApiKey) |
| Inativar consulta dados trabalhador Celcoin | `/Api/V1/Celcoin/Inative-Consult-Data-Worker` | POST | Inativa consulta de dados do trabalhador |
| Inativar consulta dados trabalhador QI | `/Api/V1/Qi/Inative-Consult-Data-Worker` | POST | Inativa consulta QI de dados do trabalhador |

##### **Limpeza de CPF** (`cypress/integration/Credito Privado/Limpeza de CPF/LimpezaCpfTests.spec.js`)
**Tags:** `@Prod`

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Login e gerar token | `/Api/V1/User/Login` | POST | Autenticação e geração de token |
| Inativar consulta dados trabalhador Celcoin | `/Api/V1/Celcoin/Inative-Consult-Data-Worker` | POST | Inativa consulta de dados do trabalhador no Celcoin |
| Inativar consulta dados trabalhador QI | `/Api/V1/Qi/Inative-Consult-Data-Worker` | POST | Inativa consulta de dados do trabalhador no QI |

#### 🟣 **Módulo Antares**

##### **Filtros** (`cypress/integration/Antares/Filtros/FiltrosTests.spec.js`)
**Tags:** `@Prod`

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Obter operações por anti-fraud | `/Api/V1/Operation/Get-All-By-Anti-Fraud` | POST | Lista operações filtradas por anti-fraud (timeout: 40s) |
| Obter por anti-fraud externo | `/Api/V1/Operation/Get-By-External-Anti-Fraud` | POST | Lista operações com anti-fraud externo (timeout: 30s) |
| Obter operações parceiro interno | `/Api/V1/Operation/Get-Operations-Partener-Internal` | POST | Lista operações do parceiro interno (timeout: 30s) |

##### **Usuário** (`cypress/integration/Antares/Usuario/UsuarioTests.spec.js`)
**Tags:** `@Prod`

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Obter registro por parâmetros | `/Api/V1/Register/Get-Register-By-Params` | GET | Busca registro por nome e tipo de cadastro |
| Obter registro por ID | `/Api/V1/Register/Get-By-Id/{id}` | GET | Busca registro completo por ID |
| Obter usuários paginados | `/Api/V1/User/Get-All-Pagination` | GET | Lista usuários com paginação |
| Obter registro por filtro | `/Api/V1/Register/Get-By-Filter-Register` | POST | Busca registros usando filtros avançados |
| Obter registro por filtro geral | `/Api/V1/Register/Get-By-Filter` | POST | Busca registros com filtro geral |
| Atualizar usuário interno | `/Api/V1/User/Update-User-Internal` | POST | Atualiza dados de usuário interno |
| Obter tipos requisição registro | `/Api/V1/Register/Get-All-Register-Request-Types` | GET | Lista tipos de requisição de registro |
| Obter grupos de requisição | `/Api/V1/User/Get-All-Request-Groups` | GET | Lista grupos de requisição disponíveis |
| Obter detalhes edição por login | `/Api/V1/User/Get-Detail-Edit-By-Login` | GET | Busca detalhes para edição do usuário |
| Login usuário Antares | `/Api/V1/User/Login` | POST | Valida token de usuário Antares |
| Adicionar usuário interno | `/Api/V1/User/Add-User-Internal` | POST | Cria novo usuário interno |
| Deletar usuário interno | `/Api/V1/User/Delete-User-Internal` | DELETE | Remove usuário interno do sistema |

#### 🟠 **Módulo Auto Contratação** (`cypress/integration/AutoContratação/AutoContrataçãoTests.spec.js`)
**Tags:** `@Prod`

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Login e gerar token | `/Api/V1/User/Login` | POST | Autenticação e geração de token |
| Obter tipos operação por grupo | `/Api/V1/OperationType/Get-All-By-Group-And-Products` | POST | Lista tipos de operação por grupo |
| Obter tabela comissão por operação | `/Api/V1/Operation/Get-All-Commission-Table-By-Id-Operation/{idOperation}` | GET | Busca tabelas de comissão |
| Obter bancos por tipo operação | `/Api/V1/Bank/Get-All-By-Id-Type-Operation` | GET | Lista bancos disponíveis |
| Obter URL de contratação | `/Api/V1/APIAccessControl/Get-URL-Contratacao/{idTypeOperation}/{idBank}` | GET | Gera URL de contratação para o cliente |

#### 🔴 **Módulo Lista Indicações** (`cypress/integration/Lista Indicacoes/ListaIndicacoesTests.spec.js`)
**Tags:** `@Prod`

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Login e gerar token | `/Api/V1/User/Login` | POST | Autenticação e geração de token |
| Obter indicações externas paginadas | `/Api/V1/Indication/Get-All-External-By-Pagination` | POST | Lista indicações externas com paginação |
| Obter sub-status de indicação | `/Api/V1/IndicationSubStatus/Get-All` | GET | Lista todos os sub-status de indicação |
| Obter tabelas comissão Corban | `/Api/V1/CommissionTableCorban/Get-All-To-Partner` | GET | Lista tabelas de comissão do Corban |
| Obter usuário por tipo | `/Api/V1/User/Get-By-Type-User` | GET | Lista usuários filtrados por tipo |
| Obter todos status operação | `/Api/V1/OperationStatus/Get-All` | GET | Lista status de operação |
| Obter todos status indicação | `/Api/V1/IndicationStatus/Get-All` | GET | Lista todos os status de indicação |

#### ⚪ **Módulo Outros** (`cypress/integration/Outros/OutrosTests.spec.js`)
**Tags:** `@Prod`

Este módulo contém testes que não se encaixam nos outros fluxos específicos do sistema.

| Teste | Endpoint | Método | Descrição |
|-------|----------|--------|-----------|
| Login e gerar token | `/Api/V1/User/Login` | POST | Autenticação e geração de token |
| Atualizar ID UnicoCheck | `/Api/V1/UnicoCheck/Update-Id-Unico` | POST | Atualiza o ID do UnicoCheck com estado do processo (Content-Type: application/json-patch+json) |

### 📝 **Status Codes Aceitos**

Os testes aceitam os seguintes status codes como válidos:
- **200**: Sucesso
- **204**: No Content (sucesso sem conteúdo de resposta)
- **409**: Conflict (aceito em alguns casos onde a operação já existe)

**Exemplo de asserção:**
```javascript
expect([200, 204, 409]).to.include(response.status);
```

### 🔑 **Headers Especiais e Autenticação**

#### **Headers Padrão**
Todos os endpoints utilizam headers centralizados através da função `getDefaultHeaders()` que inclui:
- `Authorization: Bearer {token}`
- `Cookie: app_token={app_token}` (com fallback automático)
- `Content-Type: application/json`
- Headers padrão do navegador (User-Agent, Sec-Fetch-*, etc.)

#### **Endpoints que Requerem xApiKey**
Alguns endpoints específicos requerem o header `xApiKey`:
- `POST /Api/V1/Qi/Add-Consult-Benefit` - Adicionar consulta benefício QI
- `GET /Api/V1/Register/Get-By-Id-Encript/{idEncript}` - Obter registro por ID encriptado
- `POST /Api/V1/Celcoin/Consult-Bonds-Worker` - Consultar vínculos trabalhador Celcoin

**Valor do xApiKey:** `05a45e8e-82ef-436a-9ccc-61ee742868a3`

#### **Autenticação por Ambiente**
- **Produção (Prod)**: Utiliza `cy.loginFgts()` para autenticação
- **Homologação (Hml)**: Utiliza `cy.loginInssHml()` com parâmetros específicos:
  - `Login`: arariwe.consultor
  - `Password`: Carbh@280100
  - `IpUser`: 45.6.130.27
  - `Latitude`: -19.626868774267518
  - `Longitude`: -44.04796943598317

#### **Timeouts Especiais**
Alguns endpoints têm timeouts customizados devido ao tempo de processamento:
- **100 segundos**: `POST /Api/V1/Qi/Online-Hiring-Portability-Refinancing` (portabilidade/refinanciamento)
- **40 segundos**: `POST /Api/V1/Operation/Get-All-By-Anti-Fraud` (anti-fraud)
- **30 segundos**: Outros endpoints do Antares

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
  │        │   ├── INSS/
  │        │   │   ├── Novo - Inss - Normal/
  │        │   │   ├── Port + Refin + Normal/
  │        │   │   ├── Simulacao Novo Port/
  │        │   │   └── Aumento Salarial/
  │        │   ├── FGTS/
  │        │   ├── Credito Privado/
  │        │   │   ├── Digitacao Credito Novo/
  │        │   │   └── Limpeza de CPF/
  │        │   ├── Antares/
  │        │   │   ├── Filtros/
  │        │   │   └── Usuario/
  │        │   ├── AutoContratação/
  │        │   ├── Lista Indicacoes/
  │        │   ├── Outros/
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
  │        │   ├── apiInssCommands.js
  │        │   ├── apiFgtsCommands.js
  │        │   ├── apiCreditoPrivadoCommands.js
  │        │   ├── apiFiltrosCommands.js
  │        │   ├── apiUsuarioCommands.js
  │        │   ├── apiAutoContratacaoCommands.js
  │        │   ├── apiListaIndicacoesCommands.js
  │        │   ├── apiOutrosCommands.js
  │        │   ├── headers.js (headers centralizados)
  │        │   ├── commands.js
  │        │   ├── appInsightsCommands.js
  │        │   └── index.js
  │        │
  │        ├── screenshots/
  │        └── videos/
  │ 
  ├── scripts/
  │   ├── run-tests.js
  │   └── run-tests-with-swagger.js
  ├── cypress.config.js
  ├── package.json
  └── README.md
```

### 📜 Scripts Disponíveis
-----------------------
- `npm run test` - Executa todos os testes
- `npm run test:headless` - Executa testes em modo headless
- `npm run test:prod` - Executa todos os testes para ambiente Prod
- `npm run test:hml` - Executa testes para ambiente Hml
- `npm run test:inss:prod` - Executa apenas testes INSS em Prod
- `npm run test:inss:hml` - Executa apenas testes INSS em Hml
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
   - `NEMESYS_URL_PROD` - URL do Nemesys em Produção
   - `NEMESYS_URL_HML` - URL do Nemesys em Homologação
   - `ANTARES_URL_PROD` - URL do Antares em Produção

2. **Variáveis Opcionais**:
   - `SWAGGER_URL` - URL customizada do Swagger (padrão: https://api.nossafintech.com.br/swagger/v1/swagger.json)
   - Pode ser sobrescrita via variáveis de pipeline no Azure DevOps

3. **Execução Manual**:
   - No Azure DevOps, ao executar o pipeline manualmente, você pode escolher o ambiente (`Prod` ou `Hml`)
   - O pipeline automaticamente configura todas as variáveis necessárias

### 🔐 Autenticação e Headers
----------------------- 
O projeto utiliza um sistema centralizado de headers e autenticação:

**Headers Centralizados (`cypress/support/headers.js`):**
- Função `getDefaultHeaders(token, options)`: Gera headers padrão para todas as requisições
- Inclui automaticamente:
  - `Authorization: Bearer {token}`
  - `Cookie: app_token={app_token}` (com fallback para valor padrão)
  - `Content-Type: application/json`
  - Headers padrão do navegador (User-Agent, Sec-Fetch-*, etc.)

**Token Management:**
- Função `getToken(win, tokenType)`: Centraliza a obtenção de tokens
- Suporta tokens do localStorage ou Cypress.env
- Suporta diferentes tipos de token (default, antares)

**Base URLs Centralizadas:**
- Função `getBaseUrl(urlType)`: Centraliza URLs base das APIs
- Suporta diferentes tipos: 'nemesys', 'antares', etc.
- Respeita o ambiente (Prod/Hml) baseado em `CYPRESS_TAG`

**Exemplo de uso:**
```javascript
const token = getToken(win);
const nemesysUrl = getBaseUrl('nemesys');
const headers = getDefaultHeaders(token);

cy.api({
    method: 'POST',
    url: `${nemesysUrl}/Api/V1/Endpoint`,
    body: bodyJson,
    headers: headers
});
```

### ⏱️ Timeouts e Retries
----------------------- 
O projeto está configurado com timeouts otimizados:

- **defaultCommandTimeout**: 30 segundos (aumentado de 4s padrão)
- **requestTimeout**: 60 segundos (para requisições HTTP)
- **Retries**: Configurado em `cypress.config.js` para testes instáveis
- **Timeouts específicos**: Alguns comandos têm timeouts customizados (ex: 100s para operações longas)

### 🔍 Camadas da arquitetura
----------------------- 

 - **fixtures:** arquivos para massa de dados estática para os testes (JSON, CSV, PNG);
 - **integration:** arquivos de testes separados em categorias/módulos da API. Extensão *.spec.js;
 - **plugins:** plugins utilizados na solução (index.js, legacy-index.js);
 - **results:** diretório com relatórios XML dos testes;
 - **support:** camada com comandos Cypress customizados:
    - Mapeamento das requisições para reuso em diferentes testes
    - Comandos específicos por módulo (INSS, FGTS, Crédito Privado, Antares, etc.)
    - Headers centralizados (`headers.js`)
    - Comando de validação do Swagger
    - Integração com Application Insights
 - **screenshots:** capturas de tela dos testes que falharam;
 - **videos:** gravação das execuções dos testes (desabilitado no pipeline);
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

**Status codes aceitos como válidos:**
- `200`: Sucesso
- `204`: No Content (sucesso sem conteúdo)
- `409`: Conflict (pode indicar que a operação já existe, aceito como válido em alguns casos)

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

**Status codes aceitos como válidos:**
```js
expect([200, 204, 409]).to.include(response.status);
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

Recurso nativo do Cypress através do arquivo cypress.config.js. [Vide documentação oficial](https://docs.cypress.io/guides/references/configuration.html#Options).

**Configurações principais:**
- `defaultCommandTimeout`: 30000ms (30 segundos)
- `requestTimeout`: 60000ms (60 segundos)
- `retries`: Configurado para testes instáveis
- `specPattern`: Filtro dinâmico baseado em `CYPRESS_TAG`

</details>

<details><summary><i>Variáveis globais por ambiente</i></summary>

Para modificar suas variáveis globais por ambiente temos uma pasta criada "cypress/environmentsConfig" com dois possíveis ambientes "Prod" e "Qa" representados pelos arquivos exampleProd.json e exampleQa.json respectivamente.

Foi feita a inclusão de um plugin (/cypress/plugins/index.js) através do método "getConfigurationByFile()" onde podemos alterar o ambiente ao executar pela linha de comando incluindo qual ambiente se deseja:

```
npx cypress run --env configfile=exampleProd
```

**Sistema de Tags:**
O projeto utiliza um sistema de tags baseado na variável `CYPRESS_TAG`:
- `CYPRESS_TAG=Prod`: Executa testes marcados com `@Prod`
- `CYPRESS_TAG=Hml`: Executa testes marcados com `@Hml`
- O filtro é aplicado dinamicamente no `cypress.config.js`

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

**Sistema Centralizado:**
O projeto utiliza funções centralizadas para gerenciar tokens e headers:
- `getToken(win, tokenType)`: Obtém token do localStorage ou Cypress.env
- `getDefaultHeaders(token, options)`: Gera headers padrão incluindo Authorization e Cookie app_token
- `getBaseUrl(urlType)`: Obtém URL base baseada no ambiente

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
- **Seleção de Ambiente**: Parâmetro para escolher entre `Prod` ou `Hml` durante a execução manual
- Execução em branches: `main`, `master`, `develop`
- Contagem correta de 120+ cenários
- Parâmetro opcional para URL do Swagger
- Relatórios detalhados com screenshots e videos
- Artefatos disponíveis para download
- JUnit Reporter para integração com Azure Test Plans

**Configuração:**
```yaml
parameters:
  - name: environment
    displayName: 'Ambiente de Execução'
    type: string
    default: 'Prod'
    values:
      - Prod
      - Hml

variables:
  CYPRESS_TAG: ${{ parameters.environment }}
```

**Resultados:**
- Relatório XML para integração com Azure Test Plans
- Screenshots dos testes que falharam
- Logs detalhados dos problemas encontrados
- Título dinâmico dos relatórios baseado no ambiente selecionado

**Otimizações de Performance:**
- ⚡ Cache do npm reduz tempo de instalação
- ⚡ Timeouts otimizados (30s defaultCommandTimeout, 60s requestTimeout)
- ⚡ Videos desabilitados (economiza ~50% do tempo)
- ⚡ `npm ci` com flags de otimização
- ⚡ Execução sequencial otimizada
- ⚡ Retries configurados para testes instáveis

</details>
