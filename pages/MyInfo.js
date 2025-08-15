
const { expect } = require('@playwright/test');

class MyInfoPage{
    constructor(page) {
        this.page = page;
        this.myInfoTab = this.page.locator("[href*='viewMyDetails']");
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.employeeImage = this.page.getByRole('img', { name: 'profile picture' }).nth(1);
        this.saveButton = this.page.getByRole('button', { name: 'Save' });
        this.errorMessage = this.page.getByText('File type not allowed');
        this.contactDetailsLink = this.page.getByRole('link', { name: 'Contact Details' });
        this.workEmailField = this.page.locator('.oxd-input.oxd-input--focus');
        this.street1Field = this.page.locator('.oxd-input.oxd-input--active').nth(0);
        this.street2Field = this.page.locator('.oxd-input.oxd-input--active').nth(1);
        this.cityField = this.page.locator('.oxd-input.oxd-input--active').nth(2);
        this.stateField = this.page.locator('.oxd-input.oxd-input--active').nth(3);
        this.zipCodeField = this.page.locator('.oxd-input.oxd-input--active').nth(4);
        this.countryDropdown = this.page.locator('form i');
    }

    async clickMyInfoTab() {
        await this.myInfoTab.click();
    }
    async verifyMyInfoPage(){
        await expect(this.assertMyInfoPage).toHaveText('PIM');
    }

    async clickonEmployeeImage() {
        await this.employeeImage.click(); 
    }

    async uploadInvalidFile(filePath) {
        const path = require('path');
        const resolvedPath = path.resolve(__dirname, '../test-data/', filePath);
        await this.page.setInputFiles('input[type="file"]', resolvedPath);
    }

    async clickOnSaveButton() {
        await this.saveButton.click();
    }

    async errorOnInvalidFileUpload() {
        await expect(this.errorMessage).toBeVisible();
    }

    async uploadFileError(error) {
        const isVisible = await this.page.getByText(error).isVisible();
        return isVisible;
    }

    async navigateToContactDetails() {
        await this.contactDetailsLink.click();
    }

    async enterWorkEmail(email) {
        await this.workEmailField.fill(email);
    }

    async enterAddress(street1, street2, city, state, zipCode, country) {
        await this.street1Field.fill(street1);
        await this.street2Field.fill(street2);
        await this.cityField.fill(city);
        await this.stateField.fill(state);
        await this.zipCodeField.fill(zipCode);
        await this.countryDropdown.click();
        await this.countryDropdown.getByRole('option', { name: country });

    }

}

module.exports = { MyInfoPage }