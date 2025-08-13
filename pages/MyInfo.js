
const { expect } = require('@playwright/test');

class MyInfoPage{
    constructor(page) {
        this.page = page;
        this.myInfoTab = this.page.locator("[href*='viewMyDetails']");
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.employeeImage = this.page.getByRole('img', { name: 'profile picture' }).nth(1);
        this.saveButton = this.page.getByRole('button', { name: 'Save' });
        this.errorMessage = this.page.getByText('File type not allowed');
    }

    async clickMyInfoTab() {
        await this.myInfoTab.click();
    }
    async verifyMyInfoPage(){
        await expect(this.assertMyInfoPage).toHaveText('PIM');
    }

    async clickonEmployeeImage() {
        await this.employeeImage.click(); 
    }

    async uploadInvalidFile() {
        const path = require('path');
        const filePath = path.resolve(__dirname, '../test-data/Contourtrainee.txt');
        await this.page.setInputFiles('input[type="file"]', filePath);
    }

    async clickOnSaveButton() {
        await this.saveButton.click();
    }

    async errorOnInvalidFileUpload() {
        await expect(this.errorMessage).toBeVisible();
    }

}

module.exports = { MyInfoPage }