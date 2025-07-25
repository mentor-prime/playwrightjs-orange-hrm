const { expect } = require('@playwright/test');
 
class AdminJob {
    constructor(page) {
        this.page = page;
        this.addButtonOnPageGrade = this.page.getByRole('button', { name: 'Add' });
        this.editIcon = this.page.locator('.oxd-icon.bi-pencil-fill');
        this.jobTitleInput = this.page.locator("div[class='oxd-input-group oxd-input-field-bottom-space'] div input[class='oxd-input oxd-input--active']");
    }
 
    async verifyAddButtonFunctionality() {
        await this.addButtonOnPageGrade.click();
    }

    async clickEditIcon(elementIndex) {
        await this.editIcon.nth(elementIndex).click();
    }

    async editJobTitle(jobTitle) {
        await this.jobTitleInput.fill(jobTitle);
    }

}
 
module.exports = { AdminJob };    