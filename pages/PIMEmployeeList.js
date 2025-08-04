const { expect } = require('@playwright/test');


class PIMEmployeeListPage {
    constructor(page){
        this.page = page;
        this.assertPIM = page.locator('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module');
        this.pimTab = this.page.locator("[href*='viewPimModule']");
        this.employeeIDField = this.page.locator("(//input[@class='oxd-input oxd-input--active'])[2]");
        this.Search = this.page.getByText('Search', { exact: true });
    }

    async clickPIMTab() {
        await this.pimTab.click();
    }
    async verifyPIM(){
        await expect(this.assertPIM).toHaveText('PIM');
    }

    async enterEmployeeId(value){
        await this.employeeIDField.fill(value)
    }

    async clickSearchButton(){
        await this.Search.click();
    }
}

module.exports = { PIMEmployeeListPage };