export default {

    testEnvironment: "node",

    verbose: true,

    collectCoverage: true,

    coverageDirectory: "coverage",

    collectCoverageFrom: [
        "controllers/**/*.js",
        "middleware/**/*.js",
        "routes/**/*.js",
        "models/**/*.js"
    ],

    setupFiles: [
        "./tests/env.setup.js"
    ],

    setupFilesAfterEnv: [
        "./tests/db.setup.js"
    ],

    testTimeout: 20000

};
