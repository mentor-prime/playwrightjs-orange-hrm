const { expect } = require('@playwright/test');

class AdminJob {
    constructor(page) {
        this.page = page;
        this.addButtonOnPageGrade = this.page.getByRole('button', { name: 'Add' });
        this.editIcon = this.page.locator('.oxd-icon.bi-pencil-fill');
        this.pageTitle = this.page.locator("h6.oxd-text.oxd-text--h6.orangehrm-main-title");
    }

    async clickEditIcon(elementIndex) {
        await this.editIcon.nth(elementIndex).click();
    }

    async verifyPageTitle(expectedTitle) {
        await expect(this.pageTitle.filter({ hasText: expectedTitle })).toHaveText(expectedTitle);
    }

}
module.exports = { AdminJob }