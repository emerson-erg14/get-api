/// <reference types="Cypress" />

// Application Insights configuration
// Pode ser configurado via variável de ambiente ou usar o valor padrão
const APP_INSIGHTS_CONNECTION_STRING = Cypress.env('APPLICATION_INSIGHTS_CONNECTION_STRING') || 
    'InstrumentationKey=61a79392-a755-4b16-a60f-6171c0bb97f3;IngestionEndpoint=https://eastus2-3.in.applicationinsights.azure.com/;LiveEndpoint=https://eastus2.livediagnostics.monitor.azure.com/;ApplicationId=f3a7b53a-e9df-44ad-902b-0fa201e4fb4a';

// Extract the instrumentation key from connection string
const INSTRUMENTATION_KEY = APP_INSIGHTS_CONNECTION_STRING.split('InstrumentationKey=')[1]?.split(';')[0] || '';
const INGESTION_ENDPOINT = APP_INSIGHTS_CONNECTION_STRING.split('IngestionEndpoint=')[1]?.split(';')[0] || '';

// Armazena resultados dos testes para envio em lote
let testResults = [];
let suiteStartTime = null;

Cypress.Commands.add('sendTestResultToAppInsights', (testResult) => {
    const {
        testName,
        status,
        duration,
        error,
        specFile,
        timestamp = new Date().toISOString()
    } = testResult;

    // Create telemetry data for Application Insights
    const telemetryData = {
        name: 'CypressTestResult',
        time: timestamp,
        iKey: INSTRUMENTATION_KEY,
        data: {
            baseType: 'EventData',
            baseData: {
                ver: 2,
                name: 'CypressTestResult',
                properties: {
                    testName: testName,
                    status: status,
                    duration: duration?.toString() || '0',
                    specFile: specFile,
                    timestamp: timestamp,
                    error: error ? error.message : null,
                    stackTrace: error ? error.stack : null
                },
                measurements: {
                    duration: duration || 0
                }
            }
        }
    };

    // Send data to Application Insights via HTTP
    if (!INGESTION_ENDPOINT || !INSTRUMENTATION_KEY) {
        cy.log('⚠️ Application Insights não configurado corretamente');
        return;
    }

    cy.request({
        method: 'POST',
        url: `${INGESTION_ENDPOINT}/v2.1/track`,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(telemetryData),
        failOnStatusCode: false,
        timeout: 60000
    }).then((response) => {
        cy.log(`📊 Test result sent to Application Insights: ${testName} - ${status} (Status: ${response.status})`);
    });
});

Cypress.Commands.add('sendTestSuiteResultToAppInsights', (suiteResult) => {
    const {
        suiteName,
        totalTests,
        passedTests,
        failedTests,
        duration,
        timestamp = new Date().toISOString()
    } = suiteResult;

    // Create telemetry data for Application Insights
    const telemetryData = {
        name: 'CypressTestSuiteResult',
        time: timestamp,
        iKey: INSTRUMENTATION_KEY,
        data: {
            baseType: 'EventData',
            baseData: {
                ver: 2,
                name: 'CypressTestSuiteResult',
                properties: {
                    suiteName: suiteName,
                    totalTests: totalTests.toString(),
                    passedTests: passedTests.toString(),
                    failedTests: failedTests.toString(),
                    timestamp: timestamp
                },
                measurements: {
                    duration: duration,
                    totalTests: totalTests,
                    passedTests: passedTests,
                    failedTests: failedTests,
                    passRate: (passedTests / totalTests) * 100
                }
            }
        }
    };

    // Send data to Application Insights via HTTP
    if (!INGESTION_ENDPOINT || !INSTRUMENTATION_KEY) {
        cy.log('⚠️ Application Insights não configurado corretamente');
        return;
    }

    cy.request({
        method: 'POST',
        url: `${INGESTION_ENDPOINT}/v2.1/track`,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(telemetryData),
        failOnStatusCode: false,
        timeout: 60000
    }).then((response) => {
        cy.log(`📊 Test suite result sent to Application Insights: ${suiteName} - ${passedTests}/${totalTests} passed (Status: ${response.status})`);
    });
});

// Hook para capturar início da suite de testes
Cypress.on('test:before:run', (attributes, test) => {
    if (!suiteStartTime) {
        suiteStartTime = Date.now();
    }
});

// Função auxiliar para enviar dados ao Application Insights (fora do contexto do Cypress)
function sendToAppInsights(telemetryData) {
    if (!INGESTION_ENDPOINT || !INSTRUMENTATION_KEY) {
        console.warn('⚠️ Application Insights não configurado corretamente');
        return;
    }

    // Usa fetch para enviar dados (funciona fora do contexto do Cypress)
    fetch(`${INGESTION_ENDPOINT}/v2.1/track`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(telemetryData)
    }).catch(error => {
        console.error('Erro ao enviar dados para Application Insights:', error);
    });
}

// Hook para enviar resultados automaticamente após cada teste
Cypress.on('test:after:run', (test, runnable) => {
    if (test && runnable) {
        const testResult = {
            testName: test.title,
            status: test.state === 'passed' ? 'passed' : 'failed',
            duration: test.duration,
            error: test.err,
            specFile: Cypress.spec?.name || runnable.title || 'Unknown'
        };
        
        // Armazena o resultado para possível envio em lote
        testResults.push(testResult);
        
        // Envia resultado individual diretamente
        const telemetryData = {
            name: 'CypressTestResult',
            time: new Date().toISOString(),
            iKey: INSTRUMENTATION_KEY,
            data: {
                baseType: 'EventData',
                baseData: {
                    ver: 2,
                    name: 'CypressTestResult',
                    properties: {
                        testName: testResult.testName,
                        status: testResult.status,
                        duration: testResult.duration?.toString() || '0',
                        specFile: testResult.specFile,
                        timestamp: new Date().toISOString(),
                        error: testResult.error ? testResult.error.message : null,
                        stackTrace: testResult.error ? testResult.error.stack : null
                    },
                    measurements: {
                        duration: testResult.duration || 0
                    }
                }
            }
        };
        
        sendToAppInsights(telemetryData);
    }
});

// Hook para enviar resultados da suite após todos os testes
Cypress.on('run:end', () => {
    // Agrupa resultados por suite
    const suites = {};
    
    testResults.forEach(result => {
        const suiteName = result.specFile || 'Unknown Suite';
        if (!suites[suiteName]) {
            suites[suiteName] = {
                suiteName: suiteName,
                totalTests: 0,
                passedTests: 0,
                failedTests: 0,
                startTime: suiteStartTime || Date.now()
            };
        }
        
        suites[suiteName].totalTests++;
        if (result.status === 'passed') {
            suites[suiteName].passedTests++;
        } else {
            suites[suiteName].failedTests++;
        }
    });
    
    // Envia resultados de cada suite diretamente
    Object.values(suites).forEach(suite => {
        const suiteResult = {
            suiteName: suite.suiteName,
            totalTests: suite.totalTests,
            passedTests: suite.passedTests,
            failedTests: suite.failedTests,
            duration: Date.now() - suite.startTime
        };
        
        const telemetryData = {
            name: 'CypressTestSuiteResult',
            time: new Date().toISOString(),
            iKey: INSTRUMENTATION_KEY,
            data: {
                baseType: 'EventData',
                baseData: {
                    ver: 2,
                    name: 'CypressTestSuiteResult',
                    properties: {
                        suiteName: suiteResult.suiteName,
                        totalTests: suiteResult.totalTests.toString(),
                        passedTests: suiteResult.passedTests.toString(),
                        failedTests: suiteResult.failedTests.toString(),
                        timestamp: new Date().toISOString()
                    },
                    measurements: {
                        duration: suiteResult.duration,
                        totalTests: suiteResult.totalTests,
                        passedTests: suiteResult.passedTests,
                        failedTests: suiteResult.failedTests,
                        passRate: (suiteResult.passedTests / suiteResult.totalTests) * 100
                    }
                }
            }
        };
        
        sendToAppInsights(telemetryData);
    });
    
    // Limpa os resultados
    testResults = [];
    suiteStartTime = null;
});
