const { Builder, By } = require('selenium-webdriver');
const assert = require('assert');

describe('Tugas Sesi 9: Web UI Automation SauceDemo', function () {
    let driver;

    before(async function () {
        driver = await new Builder().forBrowser('chrome').build();
    });

    after(async function () {
        await driver.quit();
    });

    it('TC-01: Sukses Login ke SauceDemo', async function () {
        // 1. Membuka halaman login
        await driver.get('https://www.saucedemo.com/');

        // 2. Mencari elemen username, password, dan tombol login berdasarkan ID
        let inputUsername = await driver.findElement(By.id('user-name'));
        let inputPassword = await driver.findElement(By.id('password'));
        let buttonLogin = await driver.findElement(By.id('login-button'));

        // 3. Action
        await inputUsername.sendKeys('standard_user');
        await inputPassword.sendKeys('secret_sauce');
        await buttonLogin.click();

        // 4. Assertion
        let titleDashboard = await driver.findElement(By.className('title')).getText();
        assert.strictEqual(titleDashboard, 'Products');
    });

    it('TC-02: Mengurutkan Produk dari A-Z', async function () {

        // 1. Mencari elemen dropdown filter
        let dropdownSort = await driver.findElement(By.className('product_sort_container'));
        await dropdownSort.click();

        // 2. Pilih opsi "Name (A to Z)" yang memiliki value atribut "az"
        let optionAZ = await driver.findElement(By.css('option[value="az"]'));
        await optionAZ.click();

        // 3. Assertion
        let firstItemName = await driver.findElement(By.className('inventory_item_name')).getText();
        assert.strictEqual(firstItemName, 'Sauce Labs Backpack');
    });
});