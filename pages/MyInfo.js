
const { expect } = require('@playwright/test');

class MyInfoPage{
    constructor(page) {
        this.page = page;
        this.myInfoTab = this.page.locator("[href*='viewMyDetails']");
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
    }

    async clickMyInfoTab() {
        await this.myInfoTab.click();
    }
    async verifyMyInfoPage(){
        await expect(this.assertMyInfoPage).toHaveText('PIM');
    }

    async editDetails(option_textss) {
        await this.page.locator('div').filter({ hasText: /^Single$/ }).nth(2).click;
        await this.page.getByRole('option', { name: option_text }).click();
    }
    async editGenderDetails(gender) {
        await this.page.getByText(gender , { exact: true }).click();
    }
}

module.exports = { MyInfoPage }