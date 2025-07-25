const { expect } = require('@playwright/test');

class AdminJob {
    constructor(page) {
        this.page = page;
        this.addButtonOnPageGrade = this.page.getByRole('button', { name: 'Add' });
    }

    async verifyAddButtonFunctionality() {
        await this.addButtonOnPageGrade.click();
    }
}

module.exports = { AdminJob };            