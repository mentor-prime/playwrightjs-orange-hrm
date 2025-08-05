const { expect } = require('@playwright/test');


class PIMEmployeeListPage {
    constructor(page){
        this.page = page;
        this.assertPIM = page.locator('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module');
        this.pimTab = this.page.locator("[href*='viewPimModule']");
        this.EmployeeName = this.page.getByPlaceholder('Type for hints...').first();
        this.EmployeeId = this.page.locator('.oxd-input.oxd-input--active').nth(1);
        this.EmployeeStatus = this.page.locator('div.oxd-select-text-input', { hasText: '-- Select --' }).first();
        this.jobTitlle = this.page.locator('div.oxd-select-text-input', { hasText: '-- Select --' }).nth(1);
        this.subUnit = this.page.locator('div.oxd-select-text-input', { hasText: '-- Select --' }).nth(2);
        this.employeeIDField = this.page.locator("(//input[@class='oxd-input oxd-input--active'])[2]");
        this.Search = this.page.getByText('Search', { exact: true });
    }

    async clickPIMTab() {
        await this.pimTab.click();
    }
    async verifyPIM(){
        await expect(this.assertPIM).toHaveText('PIM');
    }

    async EmployeeNemVisibility() {
        await expect(this.EmployeeName).toBeVisible();
    }

    async EmployeeIdVisibility() {
        await expect(this.EmployeeId).toBeVisible();
    }

    async EmployeeStatusVisibility() {
        await expect(this.EmployeeStatus).toBeVisible();
    }

    async jobTitleVisibility() {
        await expect(this.jobTitlle).toBeVisible();
    }
    
    async subUnitVisibility() {
        await expect(this.subUnit).toBeVisible();
    }

    async enterEmployeeId(value){
        await this.employeeIDField.fill(value)
    }

    async clickSearchButton(){
        await this.Search.click();
    }

}

module.exports = { PIMEmployeeListPage };