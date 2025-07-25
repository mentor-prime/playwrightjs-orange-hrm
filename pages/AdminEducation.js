const { expect } = require('@playwright/test');

class AdminEducationPage {

    constructor(page) {
        this.page = page;
        this.deleteIcon = this.page.locator('.oxd-icon.bi-trash');
        this.confirmDeleteBtn = this.page.getByRole('button', { name: 'Yes, Delete' });
        this.addButton = this.page.getByRole('button', { name: 'Add' });

    }

    async clickDeleteIcon(elementIndex) {
        await this.deleteIcon.nth(elementIndex).click();
    }

    async confirmDelete() {
        await this.confirmDeleteBtn.click();
    }

    async clickAddButton() {
        await expect(this.addButton).toBeVisible();
        await this.addButton.click();
        await expect(this.page).toHaveURL(/.*saveSkills/);
        console.log("Verify 'Add' button functionality is present, clickable and redirect to Add Skill Page.");
    }

    async verifyRecordsCount() {
        await expect(this.recordsFound).toHaveText(/\(\d+\) Record Found/);
    }
}

module.exports = { AdminEducationPage };              
