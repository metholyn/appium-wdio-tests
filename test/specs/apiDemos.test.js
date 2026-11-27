const { expect } = require('chai');

describe('API-Demos Android tests (Appium + WebdriverIO)', function () {

  afterEach(async function () {
    // Return to main screen after each test
    await driver.terminateApp('io.appium.android.apis');
    await driver.activateApp('io.appium.android.apis');
  });

  it('should enter country name in Views -> Auto Complete -> Screen Top', async function () {
    // 1. Accessibility ID strategy
    const viewsBtn = await $('~Views');
    await viewsBtn.click();

    // 2. Android UiSelector strategy
    const autoCompleteBtn = await $('android=new UiSelector().text("Auto Complete")');
    await autoCompleteBtn.click();

    // 3. XPath strategy
    const screenTopBtn = await $('//android.widget.TextView[@content-desc="1. Screen Top"]');
    await screenTopBtn.click();

    // 4. Class name / Resource ID strategy
    const countryInput = await $('android.widget.AutoCompleteTextView');
    await countryInput.setValue('Ukraine');

    const actualText = await countryInput.getText();
    expect(actualText).to.equal('Ukraine');
  });

});
