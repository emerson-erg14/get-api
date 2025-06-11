const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const resultsDir = path.resolve('cypress/results');
const oldFile = path.join(resultsDir, 'test-results.xml');
const newFile = path.join(resultsDir, `test-results-${timestamp}.xml`);

console.log('Running Cypress tests...');

const cypress = spawn('npx', ['cypress', 'run'], { shell: true });

cypress.stdout.on('data', data => process.stdout.write(data));
cypress.stderr.on('data', data => process.stderr.write(data));

cypress.on('close', (code) => {
    if (fs.existsSync(oldFile)) {
        fs.renameSync(oldFile, newFile);
        console.log(`✅ Relatório salvo como: ${newFile}`);
    } else {
        console.warn(`⚠️ Arquivo não encontrado: ${oldFile}`);
    }

    process.exit(code); // retorna o mesmo código de saída (sucesso ou falha)
});
