const { expect } = require('@playwright/test');

class MaintenancePage{
    constructor(page) {
        this.page = page;
        this.maintenanceTab = this.page.locator("[href*='viewMaintenanceModule']");
        this.assertmaintenancePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.adminVerify = this.page.locator(".oxd-text.oxd-text--h6.orangehrm-admin-access-title");
        this.inputPass = this.page.locator("input[name='password']");
        this.clickConfirmBtn = this.page.locator("button[type='submit']");
    }


    async clickmaintenanceTab() {
        await this.maintenanceTab.click();
    }
    async verifyAdmin(){
        await expect(this.adminVerify).toContainText('Administrator Access')
    }
    async enterPassword(password){
        await this.inputPass.fill(password)
    }
    async clickConfirm(){
        await this.clickConfirmBtn.click();
    }
    async verifymaintenancePage(){
        await expect(this.assertmaintenancePage).toHaveText('Maintenance');
    }

    async verifyTabs() {
        await expect(this.page.getByRole('button', { name: 'Upgrade' })).toBeVisible();
        await expect(this.page.getByRole('button', { name: '' })).toBeVisible();
        await expect(this.page.getByRole('link', { name: 'client brand banner' })).toBeVisible();
    }

    async verifySidesTabs() {
        await expect(this.page.getByLabel('Sidepanel').locator('div').filter({ hasText: 'AdminPIMLeaveTimeRecruitmentMy' })).toBeVisible();
    }

    async verifyPurgeNavigation() {
        await expect(this.page.thisgetByRole('listitem').filter({ hasText: 'Purge Records' })).toBeVisible();
    }

    async clickAccessRecords() {
        await this.page.getByRole('listitem').filter({ hasText: 'Access Records' }).click();
    }
}

module.exports = { MaintenancePage }