
const { expect } = require('@playwright/test');

class MyInfoPage {
    constructor(page) {
        this.page = page;
        this.myInfoTab = this.page.locator("[href*='viewMyDetails']");
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.fieldErrorMessage = this.page.locator(".oxd-text.oxd-text--span.oxd-input-field-error-message.oxd-input-group__message");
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

}

module.exports = { MyInfoPage }