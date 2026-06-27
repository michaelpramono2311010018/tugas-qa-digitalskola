const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Tugas Sesi 10: SauceDemo UI Automation (with Hooks)', function () {
    let driver;

    this.timeout(30000);

    // ==========================================
    // HOOKS: beforeEach
    // ==========================================
    beforeEach(async function () {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.get('https://www.saucedemo.com/');
    });

    // ==========================================
    // HOOKS: afterEach
    // ==========================================
    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    // ==========================================
    // TEST CASE 1: Login Sukses
    // ==========================================
    it('Harus berhasil login dengan kredensial yang valid', async function () {
        // Input Username
        await driver.findElement(By.id('user-name')).sendKeys('standard_user');
        
        // Input Password
        await driver.findElement(By.id('password')).sendKeys('secret_sauce');
        
        // Klik tombol Login
        await driver.findElement(By.id('login-button')).click();

        // Menunggu hingga judul "Products" muncul
        let titleElement = await driver.wait(until.elementLocated(By.className('title')), 5000);
        let titleText = await titleElement.getText();

        // Assertion / Validasi
        assert.strictEqual(titleText, 'Products');
    });

    // ==========================================
    // TEST CASE 2: Mengurutkan Produk (A-Z)
    // ==========================================
    it('Harus berhasil mengurutkan produk dari A sampai Z', async function () {
        // (Pre-condition): Karena tiap test case browsernya di-reset oleh hooks, maka harus dilakukan login ulang
        await driver.findElement(By.id('user-name')).sendKeys('standard_user');
        await driver.findElement(By.id('password')).sendKeys('secret_sauce');
        await driver.findElement(By.id('login-button')).click();

        // Menunggu hingga elemen dropdown filter/sorting muncul
        let filterDropdown = await driver.wait(until.elementLocated(By.className('product_sort_container')), 5000);
        
        // Klik dropdown
        await filterDropdown.click();

        // Pilih opsi "Name (A to Z)" yang memiliki value "az"
        let optionAZ = await filterDropdown.findElement(By.css('option[value="az"]'));
        await optionAZ.click();

        // Validasi: Ambil nama produk pertama di halaman setelah di-sort
        let firstProductNameElement = await driver.wait(until.elementLocated(By.className('inventory_item_name')), 5000);
        let firstProductName = await firstProductNameElement.getText();

        assert.strictEqual(firstProductName, 'Sauce Labs Backpack');
    });
});