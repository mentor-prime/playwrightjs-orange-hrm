const { expect } = require('@playwright/test');

class TimePage {
    constructor(page) {
        this.page = page;
        this.timeTab = this.page.locator("[href*='viewTimeModule']");
        this.assertTimePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-level")
        this.editButton = this.page.getByRole('button', { name: 'Edit' });
        this.projectField = this.page.getByRole('textbox', { name: 'Type for hints...' });
        this.activityDropDown = this.page.getByRole('cell', { name: '-- Select -- ' }).locator('i');
    }

    async clickTimeTab() {
        await this.timeTab.click();
    }
    async verifyTimePage() {
        await expect(this.assertTimePage).toHaveText('Timesheets');
    }

    async searchEmployee(name){
        await this.page.getByRole('textbox', { name: 'Type for hints...' }).fill(name)
    }

    async clickViewButton(){
        await this.page.locator('form').getByRole('button', { name: 'View' }).click();
    }

    async clickOnViewReports(){
        await this.page.getByRole('row', { name: 'manda akhil user 2023-16-01' }).getByRole('button').click();
    }

    async myTimesheetNavigation(){
        await this.page.getByRole('listitem').filter({ hasText: 'Timesheets' }).click();
        await this.page.getByRole('listitem').filter({ hasText: /^My Timesheets$/ }).click();
    }
}

module.exports = { TimePage }