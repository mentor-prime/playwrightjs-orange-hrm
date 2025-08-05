const { expect } = require('@playwright/test');


class PIMEmployeeListPage {
    constructor(page) {
        this.page = page;
        this.assertPIM = page.locator('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module');
        this.pimTab = this.page.locator("[href*='viewPimModule']");
        this.employeeIDField = this.page.locator("(//input[@class='oxd-input oxd-input--active'])[2]");
        this.Search = this.page.getByText('Search', { exact: true });
    }

    async clickPIMTab() {
        await this.pimTab.click();
    }
    async verifyPIM() {
        await expect(this.assertPIM).toHaveText('PIM');
    }

    async searchEmployeeByPartialName(partialName) {
        const input = this.page.locator('input[placeholder="Type for hints..."]').first();
        await input.fill(partialName);
        const suggestion = this.page.locator('.oxd-autocomplete-option');
        await suggestion.first().waitFor({ state: 'visible' });
        await suggestion.first().click();
        const searchbtn = this.page.getByText(' Search ', { exact: true });
        await searchbtn.click();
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

    async enterEmployeeId(value) {
        await this.employeeIDField.fill(value)
    }

    async clickSearchButton(){
        await this.Search.click();
    }
}

module.exports = { PIMEmployeeListPage };