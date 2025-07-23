const { expect } = require('@playwright/test');

class DashboardPage {
    constructor(page) {
        this.page = page;
        this.welcomeMessage = this.page.locator("img[alt='client brand banner']");
        this.title = page.getByRole('heading', { name: 'Dashboard', level: 6 });
        this.leaveLink = page.locator('[href*="/web/index.php/leave/viewLeaveModule"]');
        this.applyLeave = page.getByRole('link', { name: 'Apply' });
        this.myLeave = page.getByRole('link', { name: 'My Leave' });
        this.timeSheet = page.locator('[href*="/web/index.php/time/viewTimeModule"]');
        this.myTimeSheet = page.getByRole('heading', { name: '/ Timesheets' });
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
    async navigateToApplyLeave() {
        await this.applyLeave.click();
    }
    async navigateToMyLeave() {
        await this.myLeave.click();
    }
    async navigateToTimeSheet() {
        await this.timeSheet.click();
        await expect(this.timeSheet).toBeVisible();
        await expect(this.timeSheet).toHaveText('Time');
    }
    async navigateToMyTimeSheet() {
        await this.myTimeSheet.click();
        await expect(this.myTimeSheet).toBeVisible();
        await expect(this.myTimeSheet).toHaveText('Timesheets');
    }
}

module.exports = { DashboardPage };