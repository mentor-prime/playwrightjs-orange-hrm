const { expect } = require('@playwright/test');

class AdminUserManagementPage {
    constructor(page) {
        this.page = page;
        this.adminTab = this.page.locator("[href*='viewAdminModule']");
        this.assertadminUserManagement = this.page.locator('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-level');
        this.searchInput = this.page.locator("div[class='oxd-input-group oxd-input-field-bottom-space'] div input[class='oxd-input oxd-input--active']");
        this.assertSearchInput = this.page.locator(".orangehrm-container");
        this.searchBtn = this.page.locator("button[type='submit']");
        this.usernameOnSearch = this.page.getByRole('textbox').nth(1);
        this.userRoleOnSearch = this.page.locator('.oxd-select-text');
        this.employeeNameOnSearch = this.page.locator('.oxd-autocomplete-text-input');
        this.statusOnSearch = this.page.locator('.oxd-input-group:has-text("Status") .oxd-select-text');
        this.submitButtonOnSearch = this.page.getByRole('button', { name: 'Search' });
    }

    async clickAdminTab() {
        await this.adminTab.click();
    }

    async verifyAdminUserManagementPage() {
        await expect(this.assertadminUserManagement).toContainText('User Management');
    }

    async searchUser(username) {
        await this.searchInput.fill(username);
    }

    async clickSearchButton() {
        await this.searchBtn.click();
    }
    
    async verifySearchInput() {
        await expect(this.assertSearchInput).toContainText('Admin');
    }

    async verifyCombinedSearchFilter(username, role, employeeName, userStatus) {
        await this.usernameOnSearch.fill(username);
        await this.userRoleOnSearch.click();
        await this.page.locator('.oxd-select-option >> text=' + role).click();
        await this.employeeNameOnSearch.fill(employeeName);
        await this.statusOnSearch.click();
        await this.page.locator('.oxd-select-option >> text=' + userStatus).click();
        await this.submitButtonOnSearch.click();
    }
}
module.exports = { AdminUserManagementPage };