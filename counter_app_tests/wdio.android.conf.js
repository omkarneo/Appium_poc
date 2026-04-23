exports.config = {
  runner: 'local',
  port: 4723,
  specs: ['./test/specs/**/*.js'],
  maxInstances: 1,

  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'Flutter',   // ← Flutter, not FlutterIntegration
    'appium:deviceName': 'emulator-5554',
    'appium:app': '/Users/omkarparekh/projects/Flutter/appium_poc/appium_poc/build/app/outputs/flutter-apk/app-debug.apk',
    'appium:newCommandTimeout': 300,
  }],

  logLevel: 'info',
  waitforTimeout: 15000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: { ui: 'bdd', timeout: 120000 },
};