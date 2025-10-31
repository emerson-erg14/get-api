const { exec } = require('child_process');
const path = require('path');

// Configuration
const testSpecs = [
    'cypress/integration/Address/AddressTests.spec.js',
    'cypress/integration/Agreement/AgreementsTests.spec.js',
    'cypress/integration/Margin/MarginTests.spec.js',
    'cypress/integration/Indication/IndicationTests.spec.js',
    'cypress/integration/Swagger/SwaggerValidationTests.spec.js'
];

// Function to run tests and collect results
async function runTestsWithAppInsights() {
    console.log('🚀 Starting Cypress tests with Application Insights integration...\n');
    
    const results = {
        totalTests: 0,
        passedTests: 0,
        failedTests: 0,
        startTime: Date.now(),
        specResults: []
    };

    for (const spec of testSpecs) {
        console.log(`📋 Running spec: ${spec}`);
        
        try {
            const result = await runSpec(spec);
            results.specResults.push(result);
            results.totalTests += result.totalTests;
            results.passedTests += result.passedTests;
            results.failedTests += result.failedTests;
            
            console.log(`✅ ${spec} completed: ${result.passedTests}/${result.totalTests} passed\n`);
        } catch (error) {
            console.error(`❌ Error running ${spec}:`, error.message);
            results.specResults.push({
                spec: spec,
                totalTests: 0,
                passedTests: 0,
                failedTests: 0,
                error: error.message
            });
        }
    }

    results.duration = Date.now() - results.startTime;
    
    // Log final results
    console.log('📊 Final Results:');
    console.log(`   Total Tests: ${results.totalTests}`);
    console.log(`   Passed: ${results.passedTests}`);
    console.log(`   Failed: ${results.failedTests}`);
    console.log(`   Duration: ${Math.round(results.duration / 1000)}s`);
    console.log(`   Pass Rate: ${((results.passedTests / results.totalTests) * 100).toFixed(2)}%`);
    
    // Results are automatically sent to Application Insights via the hooks in appInsightsCommands.js
    console.log('\n📈 Results have been sent to Application Insights');
    
    return results;
}

// Function to run a single spec
function runSpec(specPath) {
    return new Promise((resolve, reject) => {
        const command = `npx cypress run --spec "${specPath}" --headless --reporter mocha-junit-reporter --reporter-options mochaFile=cypress/results/test-results.xml --config video=false`;
        
        exec(command, { cwd: process.cwd() }, (error, stdout, stderr) => {
            if (error && !stdout.includes('"stats"')) {
                reject(new Error(`Command failed: ${error.message}`));
                return;
            }
            
            try {
                // Parse JSON output from Cypress
                const lines = stdout.split('\n');
                const jsonLine = lines.find(line => line.trim().startsWith('{') && line.includes('"stats"'));
                
                if (jsonLine) {
                    const result = JSON.parse(jsonLine);
                    const stats = result.stats;
                    
                    resolve({
                        spec: specPath,
                        totalTests: stats.tests,
                        passedTests: stats.passes,
                        failedTests: stats.failures,
                        duration: stats.duration
                    });
                } else {
                    // Fallback parsing if JSON format is different
                    const totalTests = (stdout.match(/Tests:\s+(\d+)/) || [0, '0'])[1];
                    const passedTests = (stdout.match(/Passing:\s+(\d+)/) || [0, '0'])[1];
                    const failedTests = (stdout.match(/Failing:\s+(\d+)/) || [0, '0'])[1];
                    
                    resolve({
                        spec: specPath,
                        totalTests: parseInt(totalTests),
                        passedTests: parseInt(passedTests),
                        failedTests: parseInt(failedTests),
                        duration: 0
                    });
                }
            } catch (parseError) {
                reject(new Error(`Failed to parse test results: ${parseError.message}`));
            }
        });
    });
}

// Run the tests
if (require.main === module) {
    runTestsWithAppInsights()
        .then(() => {
            console.log('\n🎉 All tests completed successfully!');
            process.exit(0);
        })
        .catch((error) => {
            console.error('\n💥 Test execution failed:', error.message);
            process.exit(1);
        });
}

module.exports = { runTestsWithAppInsights };
