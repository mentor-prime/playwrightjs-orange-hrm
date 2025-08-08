const { expect } = require('@playwright/test');

class PIMAddEmplyeePage {
    constructor(page) {
        this.page = page;
        this.assertAddEmplyee = this.page.locator(".oxd-text.oxd-text--h6.orangehrm-main-title");
        this.firstNameInput = this.page.locator('input[name="firstName"]');
        this.lastNameInput = this.page.locator('input[name="lastName"]');
        this.middleNameInput = this.page.locator('input[name="middleName"]');
        this.employeeIdInput = this.page.locator('.oxd-input.oxd-input--active').nth(3);
        this.userName = this.page.locator('.oxd-input.oxd-input--focus');
        this.passwordInput =this.page.locator('input[type="password"]').first();
        this.confirmPasswordInput = this.page.locator('input[type="password"]').nth(1);
        this.passMismatchError = this.page.getByText('Passwords do not match');
        
    }

    async verifyErrorToast(message) {
        const errorToast = this.passMismatchError;
        await expect(errorToast).toHaveText(message);
    }
    async verifyAddEmplyeePage() {
        await expect(this.assertAddEmplyee).toHaveText('Add Employee')
    }

    async addCustomEmployeeID(firstName, middleName, lastName, employeeId) {
        await this.page.locator('input[placeholder="First Name"]').fill(firstName);
        await this.page.locator('input[placeholder="Middle Name"]').fill(middleName);
        await this.page.locator('input[placeholder="Last Name"]').fill(lastName);
        const employeeIdField = this.page.locator('input.oxd-input').nth(3);
        await employeeIdField.fill('');
        await employeeIdField.fill(employeeId);
        await this.page.getByText(' Save ', { exact: true });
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

    async verifyProfilePictureUpload() {
        const uploadButton = this.page.locator('button.employee-image-action');
        await uploadButton.click();
        const path = require('path');
        const filePath = path.resolve(__dirname, '../test-data/brand.png');
        const fileInputs = this.page.locator('input[type="file"]');
        await fileInputs.setInputFiles(filePath);

    }
    async enterLastNameField(fieldPlaceholder, value) {
        const input = this.page.locator(`input[placeholder='${fieldPlaceholder}']`);
        await input.fill(value);
    }
    async uploadInvalidImage() {
        const path = require('path');
        const filePath = path.resolve(__dirname, '../test-data/Invalid Image logo-exceeding 5 MB.jpg');
        await this.page.setInputFiles('input[type="file"]', filePath);
    }
    async enterLoginDetails(username, password, confirmPassword) {
        await this.userName.fill(username);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(confirmPassword);
    }
}
module.exports = { PIMAddEmplyeePage };