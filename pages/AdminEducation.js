const { expect } = require('@playwright/test');

class AdminEducationPage {
    constructor(page) {
        this.page = page;
        this.recordsFound = this.page.locator('text=/\\(\\d+\\) Records? Found/');
    }

    async verifyRecordsCount() {
        await expect(this.recordsFound).toHaveText(/\(\d+\) Record Found/);
    }
}

module.exports = { AdminEducationPage };              