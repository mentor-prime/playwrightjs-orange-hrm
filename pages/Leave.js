const { expect } = require('@playwright/test');

class LeavePage{
    constructor(page) {
        this.page = page;
        this.leaveTab = this.page.locator("[href*='viewLeaveModule']");
        this.assertleavePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.leaveTypeDropdown = page.locator('.oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').first();
        this.personalLeaveOption = page.getByRole('option', { name: 'CAN - Personal' });
        this.employeeNameInput = page.getByRole('textbox', { name: 'Type for hints...' });
        this.subunitDropdown = page.locator('div:nth-child(2) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon');
        this.administrationOption = page.getByText('Administration');
        this.invalidMessage = page.getByText('Invalid');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.leaveStatusDropdown = page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first();
        this.scheduledStatusOption = page.getByText('Scheduled');
    }

    async clickleaveTab() {
        await this.leaveTab.click();
    }
    async verifyleavePage(){
        await expect(this.assertleavePage).toHaveText('Leave');
    }
    async selectLeaveStatusScheduled() {
        await this.leaveStatusDropdown.click();
        await this.scheduledStatusOption.click();
    }

    async selectLeaveTypePersonal() {
        await this.leaveTypeDropdown.click();
        await this.personalLeaveOption.click();
    }

    async searchEmployee(name) {
        await this.employeeNameInput.dblclick();
        await this.employeeNameInput.fill(name);
    }

    async selectSubunitAdministration() {
        await this.subunitDropdown.click();
        await this.administrationOption.click();
    }

    async clickInvalidMessage() {
        await this.invalidMessage.click();
    }

    async clickSearchButton() {
        await this.searchButton.click();
    }

}

module.exports = { LeavePage }