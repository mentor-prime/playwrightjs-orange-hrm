const { expect } = require('@playwright/test');

class DashboardPage {
    constructor(page) {
        this.page = page;
        this.welcomeMessage = this.page.locator("img[alt='client brand banner']");
this.buzzPage = this.page.locator('a:has-text("Buzz")');
        
    }

    async verifyWelcomeMessage() {
        await expect(this.welcomeMessage).toBeVisible();
    }

    async navigateToBuzzPage() {
        await this.buzzPage.click();
        await expect(this.page).toHaveURL(/.*buzz/);
    }
}

module.exports = { DashboardPage };