const { expect } = require('@playwright/test');

class PerformancePage{
    constructor(page) {
        this.page = page;
        this.performanceTab = this.page.locator("[href*='viewPerformanceModule']");
        this.assertPerformancePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
    }

    async clickperformanceTab() {
        await this.performanceTab.click();
    }
    async verifyPerformancePage(){
        await expect(this.assertPerformancePage).toHaveText('Performance');
    }
    
    async selectDropDownItem(itemText) {
        await this.page.click(`ul.oxd-dropdown-menu >> text="${itemText}"`);
    }

    async clickTopMenu(menuItemText) {
        await this.page
            .locator(`nav[role='navigation'] li:has-text("${menuItemText}")`)
            .click();
    }
}

module.exports = { PerformancePage }