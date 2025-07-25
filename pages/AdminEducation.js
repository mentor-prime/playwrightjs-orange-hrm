const { expect } = require('@playwright/test');

class AdminEducationPage {
    constructor(page){
        this.page=page;
        this.addBtn = page.getByRole('button', { name: 'Add' });
        this.assertAddPage = page.locator(".oxd-text.oxd-text--h6.orangehrm-main-title");
    }

    async clickAddBtn(){
        await this.addBtn.click();
    }

    async verifyAddEducationPage(){
        await expect(this.assertAddPage).toHaveText("Add Education");
    }


    async verifyRecordsCount() {
        await expect(this.recordsFound).toHaveText(/\(\d+\) Record Found/);
    }
}

module.exports = { AdminEducationPage };              