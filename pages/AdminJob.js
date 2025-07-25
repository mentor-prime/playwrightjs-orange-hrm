const { expect } = require('@playwright/test');

class AdminJob {
    constructor(page) {
        this.page = page;
        this.addButtonOnPageGrade = this.page.getByRole('button', { name: 'Add' });
        this.recordsFound = this.page.locator('text=/\\(\\d+\\) Records? Found/');
    }

    async verifyAddButtonFunctionality() {
        await this.addButtonOnPageGrade.click();
    }
    async verifyRecordsCount() {
        await expect(this.recordsFound).toHaveText(/ *\(\d+\) Records? Found/);
    }
}

module.exports = { AdminJob };    