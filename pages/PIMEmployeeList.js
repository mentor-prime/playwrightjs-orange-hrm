const { expect } = require('@playwright/test');


class PIMEmployeeListPage {
    constructor(page){
        this.page = page;
        this.assertPIM = page.locator('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module');
        this.pimTab = this.page.locator("[href*='viewPimModule']");
    }

    async clickPIMTab() {
        await this.pimTab.click();
    }
    async verifyPIM(){
        await expect(this.assertPIM).toHaveText('PIM');
    }
}

module.exports = { PIMEmployeeListPage };