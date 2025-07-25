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
        this.buzzPage = this.page.locator('a:has-text("Buzz")');
        this.assignLeaveLink = this.page.getByRole('button', { name: 'Assign Leave' });
        this.leaveListLink = this.page.getByRole('button', { name: 'Leave List' });
        this.timesheetLink = this.page.getByRole('button', { name: 'Timesheets' });
        this.title = page.getByRole('heading', { name: 'Dashboard', level: 6 });
        this.leaveLink = page.locator('[href*="/web/index.php/leave/viewLeaveModule"]');
        this.applyLeave = page.getByRole('link', { name: 'Apply' });
        this.myLeave = page.getByRole('link', { name: 'My Leave' });
        this.timeSheet = page.locator('[href*="/web/index.php/time/viewTimeModule"]');
        this.myTimeSheet = page.getByRole('heading', { name: '/ Timesheets' });
        this.buzz = page.locator('[href*="/web/index.php/buzz/viewBuzz"]');
        this.recentpost = page.locator('.oxd-button.oxd-button--medium.oxd-button--label-warn.orangehrm-post-filters-button')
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
  
    async navigateToBuzz() {
        await this.buzz.click();
        await expect(this.buzz).toBeVisible();
        await expect(this.buzz).toHaveText('Buzz');
    }
  
    async navigateToRecentPost() {
        await this.recentpost.click();
        await expect(this.recentpost).toBeVisible();
    }
}

module.exports = { DashboardPage };