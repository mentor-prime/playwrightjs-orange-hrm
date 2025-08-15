
const { expect } = require('@playwright/test');

class MyInfoPage{
    constructor(page) {
        this.page = page;
        this.myInfoTab = this.page.locator("[href*='viewMyDetails']");
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module");
        this.salaryTab = this.page.locator("[href*='viewSalaryList']");
    }

    async clickMyInfoTab() {
        await this.myInfoTab.click();
    }
    async verifyMyInfoPage(){
        await expect(this.assertMyInfoPage).toHaveText('PIM');
    }

    async clickSalaryTab() {
        await this.salaryTab.click();
    }
}

module.exports = { MyInfoPage }