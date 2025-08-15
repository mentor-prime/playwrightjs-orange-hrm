const { expect } = require('@playwright/test');

class LeavePage{
    constructor(page) {
        this.page = page;
        this.leaveTab = this.page.locator("[href*='viewLeaveModule']");
        this.assertleavePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
    }

    async clickleaveTab() {
        await this.leaveTab.click();
    }
    async verifyleavePage(){
        await expect(this.assertleavePage).toHaveText('Leave');
    }

    async entitlementPageNavigation() {
        await this.page.getByText('Entitlements').click();
        await this.page.getByRole('menuitem', { name: 'Add Entitlements' }).click();
    }
     async positiveEntitlement(leave) {
        await this.page.getByRole('textbox').nth(2).fill(leave);
    }
    async negativeEntitlement(leave) {
        await this.page.getByRole('textbox').nth(2).fill(leave);
        await expect(this.page.getByText('Should be a number with upto')).toBeVisible();
    }
}

module.exports = { LeavePage }