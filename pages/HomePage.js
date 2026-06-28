const { By } = require('selenium-webdriver');

class HomePage {
    constructor(driver) {
        this.driver = driver;
        this.headerTitle = By.className('title');
        this.addToCartBtn = By.id('add-to-cart-sauce-labs-backpack');
        this.cartIcon = By.className('shopping_cart_link');
        this.checkoutBtn = By.id('checkout');
        
        this.firstName = By.id('first-name');
        this.lastName = By.id('last-name');
        this.postalCode = By.id('postal-code');
        this.continueBtn = By.id('continue');
        this.finishBtn = By.id('finish');
        this.completeHeader = By.className('complete-header');
    }

    async getHeaderTitle() {
        return await this.driver.findElement(this.headerTitle).getText();
    }

    async addBackpackToCart() {
        await this.driver.findElement(this.addToCartBtn).click();
    }

    async proceedToCheckout(first, last, postal) {
        await this.driver.findElement(this.cartIcon).click();
        await this.driver.findElement(this.checkoutBtn).click();
        
        await this.driver.findElement(this.firstName).sendKeys(first);
        await this.driver.findElement(this.lastName).sendKeys(last);
        await this.driver.findElement(this.postalCode).sendKeys(postal);
        
        await this.driver.findElement(this.continueBtn).click();
        await this.driver.findElement(this.finishBtn).click();
    }

    async getCheckoutCompleteMessage() {
        return await this.driver.findElement(this.completeHeader).getText();
    }
}
module.exports = HomePage;