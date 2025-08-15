
const { expect } = require('@playwright/test');

class MyInfoPage {
    constructor(page) {
        this.page = page;
        this.myInfoTab = this.page.locator("[href*='viewMyDetails']");
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module");
        this.dependentsTab = this.page.getByRole('link', { name: 'Dependents' });
        this.addButton = this.page.getByRole('button', { name: 'Add' }).first();
        this.name = this.page.locator('input.oxd-input.oxd-input--active').nth(0);
        this.dropDown = this.page.locator('i.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow');
        this.date = this.page.locator('i.oxd-icon.bi-calendar.oxd-date-input-icon');
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.myInfoLink = this.page.getByRole('link', { name: 'My Info' });
        this.dependentsLink = this.page.getByRole('link', { name: 'Dependents' });
        this.jobPageLink = this.page.getByRole('link', { name: 'Job' });
        this.addButton = this.page.getByRole('button', { name: ' Add' }).first();
        this.nameField = this.page.getByRole('textbox').nth(1);
        this.relationshipDropdown = this.page.locator('form i').first();
        this.dobDropdown = this.page.locator('form i').nth(1);
        this.saveButton = this.page.getByRole('button', { name: 'Save' });
        this.editButton = this.page.getByRole('button', { name: '' }).first();
        this.deleteButton = this.page.getByRole('button', { name: '' }).first();
        this.confirmDeleteButton = this.page.getByRole('button', { name: ' Yes, Delete' });
        this.usernameField = this.page.getByRole('textbox', { name: 'Username' });
        this.passwordField = this.page.getByRole('textbox', { name: 'Password' });
        this.loginButton = this.page.getByRole('button', { name: 'Login' });
        this.immigrationLink = this.page.getByRole('link', { name: 'Immigration' });
        this.addButton = this.page.getByRole('button', { name: ' Add' }).first();
        this.immigrationLink = this.page.getByRole('link', { name: 'Immigration' });
        this.passportNumber = this.page.locator('div:nth-child(2) > .oxd-input').first();
        this.eligibleStatus = this.page.locator('div:nth-child(4) > .oxd-input-group > div:nth-child(2) > .oxd-input');
        this.issuedBy = this.page.locator('form i').nth(2);
        this.comment = this.page.getByRole('textbox', { name: 'Type Comments here' });
        this.expiryDateErrorMsg=this.page.getByText('Expiry date should be after');
        this.jobDetailHeading=this.page.getByRole('heading', { name: 'Job Details' });
        this.joinDateLAble=this.page.getByText('Joined Date');
        this.jobTitleLabel=this.page.getByText('Job Title');
    }

    async clickMyInfoTab() {
        await this.myInfoTab.click();
    }
    async verifyMyInfoPage() {
        await expect(this.assertMyInfoPage).toHaveText('PIM');
    }
    async navigateToDependents() {
        await this.dependentsTab.click();
    }

    async clickOnAddButton() {
        await this.addButton.click();
    }

    async navigateToJobPage() {
        await this.jobPageLink.click();
    }

    async openDependents() {
        await this.myInfoLink.click();
        await this.dependentsLink.click();
    }

    async addDependent(name, relationship, dateString) {
        await this.addButton.click();
        await this.nameField.fill(name);
        await this.relationshipDropdown.click();
        await this.page.getByRole('option', { name: relationship }).click();
        await this.selectDateOfBirth(dateString); // call directly
        await this.saveButton.click();
    }
    async editDependent(relationship, description) {
        await this.editButton.click();
        await this.relationshipDropdown.click();
        await this.page.getByRole('option', { name: relationship }).click();
        await this.page.getByRole('textbox').nth(2).fill(description);
        await this.saveButton.click();
    }

    async deleteDependent() {
        await this.deleteButton.click();
        await this.confirmDeleteButton.click();
    }

    async selectDateOfBirth(dateString) {
        const [year, month, day] = dateString.split('-');

        // Open date picker
        await this.page.locator('form i').nth(1).click();

        // Click year dropdown
        await this.page.locator('.oxd-date-input-calendar .oxd-calendar-selector-year').click();

        // Select year
        await this.page.getByText(year, { exact: true }).click();

        // Click month dropdown (so month list appears)
        await this.page.locator('.oxd-date-input-calendar .oxd-calendar-selector-month').click();

        // Month names array
        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];

        // Select month
        await this.page.getByText(monthNames[parseInt(month) - 1], { exact: true }).click();

        // Select day
        await this.page.getByText(day.replace(/^0/, ''), { exact: true }).click();
    }
    async clickSave() {
        await this.saveButton.click();
    }

    async clickEdit() {
        await this.editButton.click();
    }

    async clickDelete() {
        await this.deleteButton.click();
        await this.confirmDeleteButton.click();
    }

    async selectDate(fieldIndex, dateString) {
        const [year, month, day] = dateString.split('-');
        await this.page.locator('form i').nth(fieldIndex).click();
        await this.page.locator('.oxd-date-input-calendar .oxd-calendar-selector-year').click();
        await this.page.getByText(year, { exact: true }).click();
        await this.page.locator('.oxd-date-input-calendar .oxd-calendar-selector-month').click();
        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        await this.page.getByText(monthNames[parseInt(month) - 1], { exact: true }).click();
        await this.page.getByText(day.replace(/^0/, ''), { exact: true }).click();
    }

    async enterPassportNumber(passportNumber) {
        await this.passportNumber.fill(passportNumber);
    }

    async enterEligibleStatus(status) {
        await this.eligibleStatus.fill(status);
    }

    async selectNationality(nationality) {
        await this.issuedBy.click();
        await this.page
            .locator('.oxd-select-dropdown') 
            .getByRole('option', { name: nationality, exact: true })
            .click();
    }

    async enterComment(comment) {
        await this.comment.fill(comment);
    }

    async navigateToImmigration() {
        await this.immigrationLink.click();
    }
    
    async expiryDateErrorMsgDisplay(){
        await expect (this.expiryDateErrorMsg).toBeVisible();
    }

      async assertJobDetails() {
        await expect(this.jobDetailHeading).toBeVisible();
    }
    async assertJoinDate() {
        await expect(this.joinDateLAble).toBeVisible();
    }
    async assertJobTitle() {
        await expect(this.jobTitleLabel).toBeVisible();
    }

}

module.exports = { MyInfoPage }