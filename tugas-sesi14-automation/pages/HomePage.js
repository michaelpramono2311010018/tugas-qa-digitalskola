class HomePage {
    get headerTitle() { return $('//android.widget.TextView[@text="PRODUCTS"]'); }
    get menuButton() { return $('~test-Menu'); }
    get logoutMenu() { return $('~test-LOGOUT'); }
    get sortButton() { return $('~test-Modal Selector Button'); }
    get sortOptionZA() { return $('//android.widget.TextView[@text="Name (Z to A)"]'); }
    get firstProductItem() { return $('(//android.view.ViewGroup[@content-desc="test-Item"])[1]//android.widget.TextView[@content-desc="test-Item title"]'); }

    async verifyOnHomePage() {
        await this.headerTitle.waitForDisplayed({ timeout: 10000 });
        return await this.headerTitle.isDisplayed();
    }

    async clickSortZA() {
        await this.sortButton.waitForDisplayed({ timeout: 5000 });
        await this.sortButton.click();
        await this.sortOptionZA.waitForDisplayed({ timeout: 5000 });
        await this.sortOptionZA.click();
    }

    async getFirstProductName() {
        return await this.firstProductItem.getText();
    }

    async logout() {
        await this.menuButton.waitForDisplayed({ timeout: 5000 });
        await this.menuButton.click();
        await this.logoutMenu.waitForDisplayed({ timeout: 5000 });
        await this.logoutMenu.click();
    }
}

module.exports = new HomePage();