/// <reference types="cypress" />

const sql = require('mssql');
const os = require('os');

const sqlConfig = {
    user: 'TesteQa',
    password: 'sTqfMBlX.35kOkZUTrakcfn',
    database: 'DBSSIMPLES',
    server: 'sql-supersimples-hml-eastus-001.database.windows.net',
    options: {
        encrypt: true,
        trustServerCertificate: true,
    },
};

module.exports = (on, config) => {
    on('task', {
        async insertTestResult({
                                   testName,
                                   suiteName,
                                   status,
                                   errorMessages,
                                   durationMs,
                                   browser,
                                   cypressVersion,
                                   runTimeStamp,
                                   branchName,
                                   env,
                                   retries,
                                   tags,
                                   Status_Code
                               }) {
            const MAX_LENGTH = 50;
            const ERROR_MAX_LENGTH = 100;

            testName = testName.slice(0, MAX_LENGTH);
            suiteName = suiteName.slice(0, MAX_LENGTH);
            status = status.slice(0, 10);
            errorMessages = (errorMessages || '').slice(0, ERROR_MAX_LENGTH);
            browser = browser.slice(0, 20);
            const osVersion = os.version().slice(0, 20);
            cypressVersion = cypressVersion.slice(0, 10);
            runTimeStamp = runTimeStamp || new Date().toISOString();
            branchName = branchName.slice(0, 30);
            env = env.slice(0, 20);
            retries = retries || 0;
            tags = tags.slice(0, 20);
            Status_Code = Status_Code ? String(Status_Code).slice(0, 10) : '000';

            try {
                await sql.connect(sqlConfig);

                await sql.query`
                    INSERT INTO Audition_Test (
                        Test_Name, Suite_Name, Status, Error_Messages,
                        Duration_Ms, Browser, OS, Cypress_Version,
                        Run_TimeStamp, Branch_Name, env, Retries,
                        tags, Status_Code
                    )
                    VALUES (
                               ${testName}, ${suiteName}, ${status}, ${errorMessages},
                               ${durationMs}, ${browser}, ${osVersion}, ${cypressVersion},
                               ${runTimeStamp}, ${branchName}, ${env}, ${retries},
                               ${tags}, ${Status_Code}
                           )
                `;

                await sql.close();
                return null;
            } catch (error) {
                await sql.close();
                throw new Error(error);
            }
        }
    });
};
