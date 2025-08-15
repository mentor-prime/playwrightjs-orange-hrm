
const { expect } = require('@playwright/test');

class MyInfoPage {
    constructor(page) {
        this.page = page;
        this.myInfoTab = this.page.locator("[href*='viewMyDetails']");
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module");
        this.salaryTab = this.page.locator("[href*='viewSalaryList']");
        this.qualificationTab = this.page.locator("[href*='viewQualifications']");
        this.addExperienceTab = this.page.locator('.oxd-button').first();
        this.companyNameinput = this.page.locator('form').getByRole('textbox').first();
        this.jobTitleInput = this.page.locator('form').getByRole('textbox').nth(1);
        this.addEducationTab = this.page.locator('.oxd-button').nth(1);
        this.educationLevelDropdown = this.page.locator('form i').first();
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
        this.fieldErrorMessage = this.page.locator(".oxd-text.oxd-text--span.oxd-input-field-error-message.oxd-input-group__message");
        this.deleteIcon = page.locator('i.oxd-icon.bi-trash');
        this.confirmDeleteButton = page.locator('button:has-text("Yes, Delete")');
    }

    async clickMyInfoTab() {
        await this.myInfoTab.click();
    }
    async verifyMyInfoPage() {
        await expect(this.assertMyInfoPage).toHaveText('PIM');
    }

    async clickSalaryTab() {
        await this.salaryTab.click();
    }

    async clickQualificationTab() {
        await this.qualificationTab.click();
    }

    async clickAddExperienceTab() {
        await this.addExperienceTab.click();
    }

    async fillExperienceDetails(companyName, jobTitle) {
        await this.companyNameinput.fill(companyName);
        await this.jobTitleInput.fill(jobTitle);
    }

    async clickAddEducationTab() {
        await this.addEducationTab.click();
    }

    async selectEducationLevel(level) {
        await this.educationLevelDropdown.click();
        await this.page.locator(`text=${level}`).click();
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

    async clickNavbarItem(value) {
        await this.page.getByRole('link', { name: value }).click();
    }

    async enterInputByIndex(index, text) {
        await this.page.locator(`(//input[@class='oxd-input oxd-input--active'])[${index}]`).fill(text);
    }

    async invalidEmailError(){
        await expect(this.page.getByText('Expected format: admin@')).toBeVisible();
    }

    async clicEmergencyContactAddButton(){
        await this.page.getByRole('button', { name: ' Add' }).first().click();
    }

    async verifyFieldMissingError(){
        await expect(this.fieldErrorMessage).toBeVisible();
    }

    async editDetails(option_text) {
        await this.page.getByText('-- Select --').nth(1).click();
        await this.page.getByText(option_text).click();
    }

    async editGenderDetails(gender) {
        await this.page.getByText(gender, { exact: true }).click();
    }

    async deleteAttachment(index) {
        await this.deleteIcon.nth(index).click();
        await this.confirmDeleteButton.click();
    }

    async clicksaveButton() {
        await this.page.getByText(' Save ', { exact: true }).click();
    }

    async clickCancelButtonOnEC() {
        await this.page.getByRole('link', { name: 'Emergency Contacts' }).click();
        await this.page.getByRole('button', { name: ' Add' }).first().click();
        await this.page.getByRole('button', { name: 'Cancel' }).click();
    }

    async clearingCookie() {
        const start = Date.now();
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/7');
        const end = Date.now();
        console.log(`Page loaded in ${end - start} ms`);
    }

    async checkValidation(name) {
        await this.page.locator('form').getByRole('textbox').first().click();
        await this.page.locator('form').getByRole('textbox').first().fill(name)
    }

    async dropDownFunctionality() {
        await this.page.getByText('-- Select --').first().click();
        await this.page.getByText('-- Select --').nth(1).click();
    }
}

module.exports = { MyInfoPage }