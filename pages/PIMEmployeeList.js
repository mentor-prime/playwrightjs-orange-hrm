const { expect } = require('@playwright/test');


class PIMEmployeeListPage {
    constructor(page) {
        this.page = page;
        this.assertPIM = page.locator('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module');
        this.pimTab = this.page.locator("[href*='viewPimModule']");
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
}

module.exports = { PIMEmployeeListPage };