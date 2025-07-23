const { expect } = require('@playwright/test');
const { ECDH } = require('crypto');

class DashboardPage {
    constructor(page) {
        this.page = page;
        this.welcomeMessage = this.page.locator("img[alt='client brand banner']");
        this.upgradeButton = this.page.locator('a.orangehrm-upgrade-link');
        this.usersDropdownTab = this.page.locator('.oxd-userdropdown-tab');
        this.logoutOption = this.page.locator('a.oxd-userdropdown-link', { hasText: 'Logout' });
        this.helpIcon = this.page.locator('button[title="Help"]');
        this.avatorOnWidget = this.page.locator("img[alt='profile picture']");
        this.widgetTitle = this.page.locator('.oxd-text.oxd-text--p', { hasText: 'Employees on Leave Today' });
    }

    async verifyWelcomeMessage() {
        await expect(this.welcomeMessage).toBeVisible();
    }

    async verifyUpgradeFunctionality() {
        await this.upgradeButton.click();
    }

    async verifyUsersDropdownTab() {
        await this.usersDropdownTab.click();
    }

    async verifyLogout() {
        await this.logoutOption.click();
    }

    async verifyHelpIcon() {
        await this.helpIcon.click();
    }

    async verifyAvatorOnWidget() {
        await expect(this.avatorOnWidget).toBeVisible();
    }

    async verifyWidgetTitle() {
        await expect(this.widgetTitle).toBeVisible();
    }
}

module.exports = { DashboardPage };