const { expect } = require('@playwright/test');

class BuzzPage{
    constructor(page) {
        this.page = page;
        this.buzzTab = this.page.locator("[href*='viewBuzz']");
        this.assertBuzzPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
    }

    async clickBuzzTab() {
        await this.buzzTab.click();
    }
    async verifyBuzzPage(){
        await expect(this.assertBuzzPage).toHaveText('Buzz');
    }
}

module.exports = { BuzzPage }