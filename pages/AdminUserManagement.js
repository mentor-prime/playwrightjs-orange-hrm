const { expect } = require('@playwright/test');

class AdminUserManagementPage {
    constructor(page) {
        this.page = page;
        this.adminTab = this.page.locator("[href*='viewAdminModule']");
        this.assertadminUserManagement = this.page.locator('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-level');
        this.searchInput = this.page.locator("div[class='oxd-input-group oxd-input-field-bottom-space'] div input[class='oxd-input oxd-input--active']");
        this.assertSearchInput = this.page.locator(".orangehrm-container");
        this.searchBtn = this.page.locator("button[type='submit']");
        this.statusDropdown = this.page.locator('.oxd-select-wrapper').nth(1);
        this.enabledOption = page.locator('div:has-text("Enabled")').first();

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
    async clickStatusDropdown() {
        await this.statusDropdown.click();
    }
    async selectEnabledStatusFromDronDown() {
        await this.enabledOption.waitFor({ state: 'visible', timeout: 5000 });
        await this.enabledOption.click();
        console.log('Enabled status selected');

    }
}
module.exports = { AdminUserManagementPage };