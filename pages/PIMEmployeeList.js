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

    async selectDropdown(indexDropdown){
        const dropdown = this.page.locator('form i').nth(indexDropdown)
        await dropdown.click();
    }

    async selectDropdownOption(dropdownOption){
        const option = this.page.getByText(dropdownOption);
        await expect(option).toBeVisible();
        await option.click();
    }
}

module.exports = { PIMEmployeeListPage };