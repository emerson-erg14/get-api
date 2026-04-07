## Testes automatizados (Cypress)

Este repositório foi **criado por mim** para centralizar e executar **testes automatizados** (principalmente de API) usando **Cypress**.

### Pré-requisitos
- Node.js 20+

### Instalação

```bash
npm install
```

### Configuração
Crie um arquivo `.env` na raiz do projeto com as variáveis necessárias do seu ambiente (URLs, usuários, senhas, tokens, etc).

Exemplo (substitua pelos seus valores):

```bash
API_BASE_URL=https://seu-endpoint-aqui
API_USER=seu_usuario
API_PASSWORD=sua_senha
```

### Execução dos testes
- Interface gráfica: `npx cypress open`
- Headless: `npx cypress run`

Se preferir, use os scripts definidos no `package.json` (se existirem), por exemplo:
- `npm run test`
- `npm run test:headless`

### Estrutura (resumo)
- `cypress/integration/`: specs de testes (`*.spec.js`)
- `cypress/support/`: comandos e helpers reutilizáveis
- `.azurepipelines/`: pipeline (se aplicável)
