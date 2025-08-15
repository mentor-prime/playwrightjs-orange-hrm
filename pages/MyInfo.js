
const { expect } = require('@playwright/test');

class MyInfoPage {
    constructor(page) {
        this.page = page;
        this.myInfoTab = this.page.locator("[href*='viewMyDetails']");
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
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