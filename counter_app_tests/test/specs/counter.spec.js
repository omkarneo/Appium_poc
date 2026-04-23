const { byValueKey, byText, byTooltip } = require('appium-flutter-finder');

describe('Flutter Counter App', () => {

  const counterFinder = byValueKey('counter');       // needs Key('counter') in main.dart
  const buttonFinder  = byValueKey('increment');      // FAB tooltip
  const decrementFinder  = byValueKey('decrement');      // FAB tooltip

  it('should show initial counter as 0', async () => {
    const text = await driver.getElementText(counterFinder);
    expect(text).toBe('0');
  });

  it('should increment to 1 after one tap', async () => {
    await driver.elementClick(buttonFinder);
    const text = await driver.getElementText(counterFinder);
    expect(text).toBe('1');
  });



  it('should increment to 6 after 5 more taps', async () => {
    for (let i = 0; i < 5; i++) {
      await driver.elementClick(buttonFinder);
    }
    const text = await driver.getElementText(counterFinder);
    expect(text).toBe('6');
  });
  
  it('should dncrement to 6 after 5 more taps', async () => {
    for (let i = 5; i >= 0; i--) {
      await driver.elementClick(decrementFinder);
    }
    const text = await driver.getElementText(counterFinder);
    expect(text).toBe('0');
  });

});