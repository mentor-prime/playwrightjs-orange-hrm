const { expect } = require('@playwright/test');

class DashboardPage {
    constructor(page) {
        this.page = page;
        this.welcomeMessage = this.page.locator("img[alt='client brand banner']");
        this.upgradeButton = this.page.locator('a.orangehrm-upgrade-link');
    }

    async verifyWelcomeMessage() {
        await expect(this.welcomeMessage).toBeVisible();
    }

    async verifyUpgradeFunctionality() {
        await this.upgradeButton.click();
    }

}

module.exports = { DashboardPage };