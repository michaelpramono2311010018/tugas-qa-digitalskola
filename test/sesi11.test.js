const { Builder } = require('selenium-webdriver');
const assert = require('assert');

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');
const { checkVisual } = require('../utils/visualHelper');

describe('Tugas Sesi 11: SauceDemo POM & Visual Regression', function () {
    let driver;
    let loginPage;
    let homePage;

    this.timeout(40000);

    beforeEach(async function () {
        driver = await new Builder().forBrowser('chrome').build();
        loginPage = new LoginPage(driver);
        homePage = new HomePage(driver);
        
        await loginPage.open();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    // ==========================================
    // POSITIVE TEST CASE
    // ==========================================
    it('TC-01 [Positive]: Login Success, Add to Cart, and Checkout', async function () {
        await loginPage.login('standard_user', 'secret_sauce');
        
        // Assertion Login Sukses
        const title = await homePage.getHeaderTitle();
        assert.strictEqual(title, 'Products');

        // Lakukan Add to Cart & Checkout
        await homePage.addBackpackToCart();
        await homePage.proceedToCheckout('Michael', 'Pramono', '12345');

        // Assertion Checkout Sukses
        const completeMsg = await homePage.getCheckoutCompleteMessage();
        assert.strictEqual(completeMsg, 'Thank you for your order!');

        // Visual Regression Check
        const isVisualMatch = await checkVisual(driver, 'checkout_success');
        assert.ok(isVisualMatch, 'Tampilan layar Checkout Success berbeda dengan baseline!');
    });

    // ==========================================
    // NEGATIVE TEST CASES
    // ==========================================
    it('TC-02 [Negative]: Login dengan Invalid Username', async function () {
        await loginPage.login('user_salah', 'secret_sauce');
        
        const errorMsg = await loginPage.getErrorMessage();
        assert.ok(errorMsg.includes('Username and password do not match'));

        // Visual Regression Check
        const isVisualMatch = await checkVisual(driver, 'error_invalid_user');
        assert.ok(isVisualMatch, 'Tampilan layar Error Invalid User berbeda!');
    });

    it('TC-03 [Negative]: Login dengan Wrong Password', async function () {
        await loginPage.login('standard_user', 'password_salah');
        
        const errorMsg = await loginPage.getErrorMessage();
        assert.ok(errorMsg.includes('Username and password do not match'));

        // Visual Regression Check
        const isVisualMatch = await checkVisual(driver, 'error_wrong_pass');
        assert.ok(isVisualMatch, 'Tampilan layar Error Wrong Pass berbeda!');
    });

    it('TC-04 [Negative]: Login dengan Locked Out User', async function () {
        await loginPage.login('locked_out_user', 'secret_sauce');
        
        const errorMsg = await loginPage.getErrorMessage();
        assert.ok(errorMsg.includes('Sorry, this user has been locked out'));

        // Visual Regression Check
        const isVisualMatch = await checkVisual(driver, 'error_locked_user');
        assert.ok(isVisualMatch, 'Tampilan layar Error Locked User berbeda!');
    });
});