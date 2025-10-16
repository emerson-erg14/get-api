const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

// Função para executar testes com URL do Swagger do arquivo .env
function runTestsWithSwagger(swaggerUrl) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const resultsDir = path.resolve('cypress/results');
    const oldFile = path.join(resultsDir, 'test-results.xml');
    const newFile = path.join(resultsDir, `test-results-${timestamp}.xml`);

    console.log('🔍 Configurações:');
    console.log(`Swagger URL: ${swaggerUrl || 'Será lida do arquivo .env'}`);
    console.log(`Validator URL: https://validator.swagger.io/validator/debug?url=${swaggerUrl || '[URL_DO_ENV]'}`);
    console.log('Total de cenários esperados: 12');
    console.log('  - Agreement: 2 cenários');
    console.log('  - Address: 5 cenários');
    console.log('  - Margin: 2 cenários');
    console.log('  - Swagger: 3 cenários');
    console.log('');

    console.log('🧪 Executando Cypress tests...');

    // Configurar variáveis de ambiente
    const env = {
        ...process.env
    };
    
    // Se uma URL foi passada como parâmetro, usar ela, senão usar a do .env
    if (swaggerUrl) {
        env.SWAGGER_URL = swaggerUrl;
    }

    const cypress = spawn('npx', ['cypress', 'run'], { 
        shell: true,
        env: env
    });

    cypress.stdout.on('data', data => process.stdout.write(data));
    cypress.stderr.on('data', data => process.stderr.write(data));

    cypress.on('close', (code) => {
        if (fs.existsSync(oldFile)) {
            fs.renameSync(oldFile, newFile);
            console.log(`✅ Relatório salvo como: ${newFile}`);
        } else {
            console.warn(`⚠️ Arquivo não encontrado: ${oldFile}`);
        }

        console.log('');
        console.log('📊 Resumo:');
        if (code === 0) {
            console.log('✅ Todos os testes passaram!');
        } else {
            console.log('❌ Alguns testes falharam (isso é esperado se o Swagger tiver problemas)');
        }
        console.log(`📁 Screenshots e videos disponíveis em: cypress/screenshots e cypress/videos`);

        process.exit(code);
    });
}

// Verificar se foi passada uma URL customizada
const customSwaggerUrl = process.argv[2];

if (customSwaggerUrl) {
    console.log(`🎯 Usando URL customizada do Swagger: ${customSwaggerUrl}`);
    runTestsWithSwagger(customSwaggerUrl);
} else {
    console.log('🎯 Usando URL do arquivo .env');
    runTestsWithSwagger();
}

module.exports = { runTestsWithSwagger };
