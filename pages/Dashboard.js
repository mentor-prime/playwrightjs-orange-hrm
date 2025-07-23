const { expect } = require('@playwright/test');

class DashboardPage {
    constructor(page) {
        this.page = page;
        this.welcomeMessage = this.page.locator("img[alt='client brand banner']");
        this.title = page.getByRole('heading', { name: 'Dashboard', level: 6 });
        this.leaveLink = page.locator('[href*="/web/index.php/leave/viewLeaveModule"]');
    }

    async verifyWelcomeMessage() {
        await expect(this.welcomeMessage).toBeVisible();
    }
    async verifyAndAssertTitle() {
        await expect(this.title).toBeVisible();
        await expect(this.title).toHaveText('Dashboard');
    }
    async navigateToLeave() {
        await this.leaveLink.click();
    }
    
}

module.exports = { DashboardPage };