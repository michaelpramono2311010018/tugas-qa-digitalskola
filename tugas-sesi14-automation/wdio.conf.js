const path = require('path');

exports.config = {
    // Runner Configuration
    runner: 'local',
    port: 4723,

    // Specify Test Files
    specs: [
        './test/specs/**/*.js'
    ],
    exclude: [],

    // Capabilities
    maxInstances: 1,
    capabilities: [{
    platformName: 'Android',
    'appium:deviceName': 'emulator-5554',
    'appium:automationName': 'UiAutomator2',
    'appium:app': 'D:\\Tugas_Git_QA\\tugas-qa-digitalskola\\tugas-sesi14-automation\\app\\sauce-demo.apk',
    'appium:autoGrantPermissions': true,
    'appium:noReset': false,
    'appium:fullReset': false
    }],

    // Test Configurations
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    
    services: ['appium'],
    
    framework: 'mocha',
    
    // Konfigurasi Allure
    reporters: [
        'spec',
        ['allure', {
            outputDir: './reports/allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
        }]
    ],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    }
}