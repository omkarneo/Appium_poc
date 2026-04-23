exports.config = {
  runner: 'local',
  port: 4723,
  specs: ['./test/specs/**/*.js'],
  maxInstances: 1,

  capabilities: [{
    platformName: 'iOS',
    'appium:automationName': 'Flutter',   // ← Flutter, not FlutterIntegration
    'appium:deviceName': 'iPhone 15',
    'appium:platformVersion': '17.0',
    'appium:app': '/absolute/path/to/counter_app/build/ios/iphonesimulator/Runner.app',
    'appium:newCommandTimeout': 300,
    'appium:bundleId': 'com.example.counterApp',
  }],

  logLevel: 'info',
  waitforTimeout: 15000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: { ui: 'bdd', timeout: 60000 },
};