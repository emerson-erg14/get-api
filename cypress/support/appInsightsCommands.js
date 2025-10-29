/// <reference types="Cypress" />

// Application Insights configuration
const APP_INSIGHTS_CONNECTION_STRING = 'InstrumentationKey=61a79392-a755-4b16-a60f-6171c0bb97f3;IngestionEndpoint=https://eastus2-3.in.applicationinsights.azure.com/;LiveEndpoint=https://eastus2.livediagnostics.monitor.azure.com/;ApplicationId=f3a7b53a-e9df-44ad-902b-0fa201e4fb4a';

// Extract the instrumentation key from connection string
const INSTRUMENTATION_KEY = APP_INSIGHTS_CONNECTION_STRING.split('InstrumentationKey=')[1].split(';')[0];
const INGESTION_ENDPOINT = APP_INSIGHTS_CONNECTION_STRING.split('IngestionEndpoint=')[1].split(';')[0];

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
    cy.request({
        method: 'POST',
        url: `${INGESTION_ENDPOINT}/v2.1/track`,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(telemetryData),
        failOnStatusCode: false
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
    cy.request({
        method: 'POST',
        url: `${INGESTION_ENDPOINT}/v2.1/track`,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(telemetryData),
        failOnStatusCode: false
    }).then((response) => {
        cy.log(`📊 Test suite result sent to Application Insights: ${suiteName} - ${passedTests}/${totalTests} passed (Status: ${response.status})`);
    });
});

// Hook to automatically send results after each test
afterEach(function() {
    const test = this.currentTest;
    if (test) {
        const testResult = {
            testName: test.title,
            status: test.state === 'passed' ? 'passed' : 'failed',
            duration: test.duration,
            error: test.err,
            specFile: test.file
        };
        
        cy.sendTestResultToAppInsights(testResult);
    }
});

// Hook to send suite results after all tests
after(function() {
    const suite = this.currentTest?.parent;
    if (suite) {
        const totalTests = suite.tests.length;
        const passedTests = suite.tests.filter(test => test.state === 'passed').length;
        const failedTests = suite.tests.filter(test => test.state === 'failed').length;
        
        const suiteResult = {
            suiteName: suite.title,
            totalTests: totalTests,
            passedTests: passedTests,
            failedTests: failedTests,
            duration: Date.now() - suite.tests[0]?.startTime || 0
        };
        
        cy.sendTestSuiteResultToAppInsights(suiteResult);
    }
});
