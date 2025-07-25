const { expect } = require('@playwright/test');
 
class AdminEducationPage {
    constructor(page){
        this.page = page;
        this.deleteIcon = this.page.locator('.oxd-icon.bi-trash');
        this.confirmDeleteBtn = this.page.getByRole('button', { name: 'Yes, Delete' });
    }
 
    async clickDeleteIcon(elementIndex) {
        await this.deleteIcon.nth(elementIndex).click();
    }
 
    async confirmDelete() {
        await this.confirmDeleteBtn.click();
    }
 
}

module.exports = { AdminEducationPage };