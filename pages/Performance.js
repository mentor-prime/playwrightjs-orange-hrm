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

    async verifyMainContentAreaTabs() {
        const tabs = this.page.locator('.oxd-tabs--horizontal .oxd-tabs--item');
        await expect(tabs).toHaveCount(3); // Assuming there are 3 main tabs
        await expect(tabs.nth(0)).toHaveText('My Trackers');
        await expect(tabs.nth(1)).toHaveText('Performance Reviews');
        await expect(tabs.nth(2)).toHaveText('Goals');
    }
}

module.exports = { PerformancePage }