const { expect } = require('@playwright/test');

class AdminJob {
    constructor(page) {
        this.page = page;
        this.addButtonOnPageGrade = this.page.getByRole('button', { name: 'Add' });
        this.assertJobTitlePage = page.locator(".oxd-text.oxd-text--h6.orangehrm-main-title");
    }
 
    async verifyAddButtonFunctionality() {
        await this.addButtonOnPageGrade.click();
    }

    async verifyJobTitilePage(){
        await expect(this.assertJobTitlePage).toHaveText('Job Titles')
    }

    async verifyAddButtonFunctionality() {
        await this.addButtonOnPageGrade.click();
    }
}

module.exports = { AdminJob };
