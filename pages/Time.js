const { expect } = require('@playwright/test');

class TimePage {
    constructor(page) {
        this.page = page;
        this.timeTab = this.page.locator("[href*='viewTimeModule']");
        this.assertTimePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-level")
    }

    async clickTimeTab() {
        await this.timeTab.click();
    }
    async verifyTimePage() {
        await expect(this.assertTimePage).toHaveText('Timesheets');
    }

    async selectDropDownItem(itemText) {
        await this.page.click(`ul.oxd-dropdown-menu >> text="${itemText}"`);
    }

    async clickTopMenu(menuItemText) {
        await this.page
            .locator(`nav[role='navigation'] li:has-text("${menuItemText}")`)
            .click();
    }

    async clickBackwardDateButton(){
        await this.page.locator('form').getByRole('button', { name: '' }).click();
    }

    async clickForwardDateButton(){
        await this.page.getByRole('button', { name: '' }).click();
    }

}

module.exports = { TimePage }