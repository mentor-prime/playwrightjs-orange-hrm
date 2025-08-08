const { expect } = require('@playwright/test');

class TimePage {
    constructor(page) {
        this.page = page;
        this.timeTab = this.page.locator("[href*='viewTimeModule']");
        this.assertTimePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-level")
        this.editButton = this.page.getByRole('button', { name: 'Edit' });
        this.projectField = this.page.getByRole('textbox', { name: 'Type for hints...' });
        this.activityDropDown = this.page.getByRole('cell', { name: '-- Select -- ' }).locator('i');
        this.assertAddPage = page.locator(".oxd-text.oxd-text--h5.oxd-table-filter-title");
        this.viewButton = page.locator('form').getByRole('button', { name: 'View' });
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

    async clickEditButton() {
        await this.editButton.click();
    }

    async projectInputField(name) {
        await this.projectField.fill(name)
        await this.page.getByText('Internal - General HR Tasks').click();
    }

    async clickActivityDropDown() {
        await this.activityDropDown.click();
    }

    async selectOption(optionName) {
        await this.page.getByRole('option', { name: optionName }).click();
    }

    async verifyStatus() {
        const status = await this.page.getByText('Status: Not Submitted').textContent();
        console.log('Current Status:', status);
    }

    async verifyPageTitle(value) {
        await expect(this.assertAddPage).toHaveText(value);
    }

    async enterEmployeeName(name) {
        await this.projectField.fill(name)
        await this.page.getByText('Rahul Das').first().click();
    }

    async clickViewButton(){
        await this.viewButton.click();
    }

    async verifyRecordsCount() {
        const locator = this.page.getByText(/\(\d+\) Records Found|No Records Found/);
        const recordsText = await locator.textContent();

        if (recordsText.includes('No Records Found')) {
            console.log('No Records Found');
        } else {
            const recordCount = recordsText.match(/\d+/)[0];
            console.log('Records Found:', recordCount);
        }
    }
}

module.exports = { TimePage }