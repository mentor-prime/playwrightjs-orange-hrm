const { expect } = require('@playwright/test');

class PIMAddEmplyeePage {
    constructor(page) {
        this.page = page;
        this.assertAddEmplyee = this.page.locator(".oxd-text.oxd-text--h6.orangehrm-main-title");
    }
    async verifyAddEmplyeePage() {
        await expect(this.assertAddEmplyee).toHaveText('Add Employee')
    }

    async enterNameField(fieldPlaceholder, value) {
        const input = this.page.locator(`input[placeholder='${fieldPlaceholder}']`);
        await input.fill(value);
    }
}
module.exports = { PIMAddEmplyeePage };