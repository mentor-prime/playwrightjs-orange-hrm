
const { expect } = require('@playwright/test');

class MyInfoPage{
    constructor(page) {
        this.page = page;
        this.myInfoTab = this.page.locator("[href*='viewMyDetails']");
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.myInfoInputField = this.page.locator(".oxd-input.oxd-input--active");
    }

    async clickMyInfoTab() {
        await this.myInfoTab.click();
    }
    async verifyMyInfoPage(){
        await expect(this.assertMyInfoPage).toHaveText('PIM');
    }

    async enterDataMyInfo(index,data){
        const inputField = await this.myInfoInputField.nth(index);
        await inputField.fill(data);
    }
}

module.exports = { MyInfoPage }