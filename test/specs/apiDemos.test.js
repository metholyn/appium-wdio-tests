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

  it('should open and confirm dialog in App -> Alert Dialogs', async function () {
    const appBtn = await $('~App');
    await appBtn.click();

    const alertDialogsBtn = await $('~Alert Dialogs');
    await alertDialogsBtn.click();

    const okCancelBtn = await $('~OK Cancel dialog with a message');
    await okCancelBtn.click();

    const dialogTitle = await $('id=android:id/alertTitle');
    expect(await dialogTitle.isDisplayed()).to.be.true;

    const okBtn = await $('id=android:id/button1');
    await okBtn.click();
  });

  it('should toggle checkbox in Preference -> Default values', async function () {
    const prefBtn = await $('~Preference');
    await prefBtn.click();

    const defaultValuesBtn = await $('android=new UiSelector().textContains("Default values")');
    await defaultValuesBtn.click();

    const checkbox = await $('android.widget.CheckBox');
    const initialState = await checkbox.getAttribute('checked');

    await checkbox.click();
    const newState = await checkbox.getAttribute('checked');

    expect(newState).to.not.equal(initialState);
  });
});
