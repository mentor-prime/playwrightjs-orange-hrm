const { expect } = require('@playwright/test');

class DashboardPage {
    constructor(page) {
        this.page = page;
        this.welcomeMessage = this.page.locator("img[alt='client brand banner']");
        this.buzzPage = this.page.locator('a:has-text("Buzz")');
        this.assignLeaveLink = this.page.getByRole('button', { name: 'Assign Leave' });
        this.leaveListLink = this.page.getByRole('button', { name: 'Leave List' });
        this.timesheetLink = this.page.getByRole('button', { name: 'Timesheets' });
    }

    async verifyWelcomeMessage() {
        await expect(this.welcomeMessage).toBeVisible();
    }

    async navigateToBuzzPage() {
        await this.buzzPage.click();
        await expect(this.page).toHaveURL(/.*buzz/);
    }

    async navigateToAssignLeave() {
        await this.assignLeaveLink.click();
        await expect(this.page).toHaveURL(/.*assignLeave/);
    }

    async navigateToLeaveList() {
        await this.leaveListLink.click();
        await expect(this.page).toHaveURL(/.*viewLeaveList/);
    }

    async navigateToTimesheet() {
        await this.timesheetLink.click();
        await expect(this.page).toHaveURL(/.*viewEmployeeTimesheet/);
    }

}

module.exports = { DashboardPage };