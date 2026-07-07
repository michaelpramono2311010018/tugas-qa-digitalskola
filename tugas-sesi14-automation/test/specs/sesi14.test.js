const LoginPage = require('../../pages/LoginPage');
const HomePage = require('../../pages/HomePage');
const credentials = require('../../test_data/credentials');
const appHelper = require('../../utils/app.helper');

describe('Sesi 14: Advanced Mobile Testing - Swag Labs App', () => {
    
    // HOOKS
    beforeEach(async () => {
        await appHelper.launch();
    });

    afterEach(async function () {
        if (this.currentTest?.state === "failed") {
            await driver.takeScreenshot();
        }
        await appHelper.reset();
    });

    after(async () => {
        await appHelper.close();
    });


    // TEST SCENARIOS

    it('TC_01: Harus sukses melakukan Login', async () => {
        await LoginPage.login(credentials.standard_user.username, credentials.standard_user.password);
        
        const isHomeDisplayed = await HomePage.verifyOnHomePage();
        expect(isHomeDisplayed).toBe(true);
    });

    it('TC_02: Harus gagal Login menggunakan invalid user', async () => {
        await LoginPage.login(credentials.invalid_user.username, credentials.invalid_user.password);
        
        const errorMsg = await LoginPage.getErrorMessageText();
        expect(errorMsg).toContain('Username and password do not match');
    });

    it('TC_03: Harus sukses melakukan Sorting (Z to A)', async () => {
        await LoginPage.login(credentials.standard_user.username, credentials.standard_user.password);
        await HomePage.verifyOnHomePage();

        await HomePage.clickSortZA();

        const firstItem = await HomePage.getFirstProductName();
        expect(firstItem).toContain('Test.allTheThings()');
    });

    it('TC_04: Harus sukses melakukan Logout', async () => {
        await LoginPage.login(credentials.standard_user.username, credentials.standard_user.password);
        await HomePage.verifyOnHomePage();

        await HomePage.logout();

        const isLoginBtnDisplayed = await LoginPage.loginButton.isDisplayed();
        expect(isLoginBtnDisplayed).toBe(true);
    });
});