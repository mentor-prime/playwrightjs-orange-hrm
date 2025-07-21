const { expect } = require('@playwright/test');

class DirectoryPage{
    constructor(page) {
        this.page = page;
        this.directoryTab = this.page.locator("[href*='viewDirectory']");
        this.assertdirectoryPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
    }

    async clickdirectoryTab() {
        await this.directoryTab.click();
    }
    async verifydirectoryPage(){
        await expect(this.assertdirectoryPage).toHaveText('Directory');
    }
}

module.exports = { DirectoryPage }