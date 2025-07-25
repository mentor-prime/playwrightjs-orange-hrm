const { expect } = require('@playwright/test');

class AdminEducationPage {
    constructor(page) {
        this.page = page;
        this.deleteIcon = this.page.locator('.oxd-icon.bi-trash');
        this.confirmDeleteBtn = this.page.getByRole('button', { name: 'Yes, Delete' });
        this.editIcon = this.page.locator('.oxd-icon.bi-pencil-fill');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.successToast = page.locator('.oxd-toast-content');
    }
    async clickDeleteIcon(elementIndex) {
        await this.deleteIcon.nth(elementIndex).click();
    }
    async confirmDelete() {
        await this.confirmDeleteBtn.click();
    }
    async clickEditIcon(elementIndex) {
        await this.editIcon.nth(elementIndex).click();
    }
    async clickSaveButton() {
        await this.saveButton.click();
    }
    async verifySuccessToast() {
        await expect(this.successToast).toBeVisible();
        await this.successToast.waitFor({ state: 'visible', timeout: 5000 });
        await expect(this.successToast).toContainText('Success');
    }
}

module.exports = { AdminEducationPage };