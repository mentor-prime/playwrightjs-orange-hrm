
const { expect } = require('@playwright/test');

class MyInfoPage {
    constructor(page) {
        this.page = page;
        this.myInfoTab = this.page.locator("[href*='viewMyDetails']");
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.deleteIcon = page.locator('i.oxd-icon.bi-trash');
        this.confirmDeleteButton = page.locator('button:has-text("Yes, Delete")');
    }

    async clickMyInfoTab() {
        await this.myInfoTab.click();
    }
    async verifyMyInfoPage() {
        await expect(this.assertMyInfoPage).toHaveText('PIM');
    }

    async editDetails(option_textss) {
        await this.page.locator('div').filter({ hasText: /^Single$/ }).nth(2).click;
        await this.page.getByRole('option', { name: option_text }).click();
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
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/7');
        const end = Date.now();
        console.log(`Page loaded in ${end - start} ms`);
    }

    async checkValidation(name) {
        await this.page.locator('form').getByRole('textbox').first().click();
        await this.page.locator('form').getByRole('textbox').first().fill(name)
    }

    async dropDownFunctionality() {
        await this.page.locator('div').filter({ hasText: /^Indian$/ }).nth(2).click();
        await this.page.locator('div').filter({ hasText: /^Single$/ }).nth(2).click();
        await this.page.locator('div').filter({ hasText: /^A\+$/ }).nth(2).click();
    }
}

module.exports = { MyInfoPage }