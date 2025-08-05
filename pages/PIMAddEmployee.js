const { expect } = require('@playwright/test');

class PIMAddEmplyeePage {
    constructor(page) {
        this.page = page;
        this.assertAddEmplyee = this.page.locator(".oxd-text.oxd-text--h6.orangehrm-main-title");
        this.firstNameInput = this.page.locator('input[name="firstName"]');
        this.lastNameInput = this.page.locator('input[name="lastName"]');
        this.middleNameInput = this.page.locator('input[name="middleName"]');
    }
    async verifyAddEmplyeePage() {
        await expect(this.assertAddEmplyee).toHaveText('Add Employee')
    }
    async enterFirstName(firstName) {
        await this.firstNameInput.fill(firstName);
    }
    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }
    async enterMiddleName(middleName) {
        await this.middleNameInput.fill(middleName);
    }

    async enterNameField(fieldPlaceholder, value) {
        const input = this.page.locator(`input[placeholder='${fieldPlaceholder}']`);
        await input.fill(value);
    }
}
module.exports = { PIMAddEmplyeePage };