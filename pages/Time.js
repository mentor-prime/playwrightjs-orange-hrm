const { expect } = require('@playwright/test');

class TimePage{
    constructor(page) {
        this.page = page;
        this.timeTab = this.page.locator("[href*='viewTimeModule']");
        this.assertTimePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-level")
    }

    async clickTimeTab() {
        await this.timeTab.click();
    }
    async verifyTimePage(){
        await expect(this.assertTimePage).toHaveText('Timesheets');
    }
}

module.exports = { TimePage }