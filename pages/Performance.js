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


}

module.exports = { PerformancePage }