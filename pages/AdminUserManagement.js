const { expect } = require('@playwright/test');

class AdminUserManagementPage {
    constructor(page) {
        this.page = page;
        this.adminTab = this.page.locator("[href*='viewAdminModule']");
        this.assertadminUserManagement = this.page.locator('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-level');
        this.searchInput = this.page.locator("div[class='oxd-input-group oxd-input-field-bottom-space'] div input[class='oxd-input oxd-input--active']");
        this.assertSearchInput = this.page.locator(".orangehrm-container");
        this.searchBtn = this.page.locator("button[type='submit']");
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

    async selectDropDownItem(itemText) {
        await this.page.click(`ul.oxd-dropdown-menu >> text="${itemText}"`);
    }

    async clickTopMenu(menuItemText) {
        await this.page.locator(`nav[role='navigation'] li:has-text("${menuItemText}")`).click();
    }
}
module.exports = { AdminUserManagementPage };