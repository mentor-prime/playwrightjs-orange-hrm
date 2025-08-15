const { expect } = require('@playwright/test');

class LeavePage{
    constructor(page) {
        this.page = page;
        this.leaveTab = this.page.locator("[href*='viewLeaveModule']");
        this.assertleavePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.leaveStatusDropdown = this.page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first();
        this.fromDate = this.page.getByRole('textbox', { name: 'yyyy-dd-mm' }).first();
        this.toDate = this.page.getByRole('textbox', { name: 'yyyy-dd-mm' }).nth(1);
    }

    async clickleaveTab() {
        await this.leaveTab.click();
    }
    async verifyleavePage(){
        await expect(this.assertleavePage).toHaveText('Leave');
    }

    async clickLeaveStatusDropdown(){
        await this.leaveStatusDropdown.click();
    }

    async clickLeaveStatus(value){
        await this.page.getByRole('option', { name: value }).click();
    }

    async clickLeaveTypeDropDown(){
        await this.page.locator("(//i)[18]").click();
    }

    async enterFromDate(date){
        await this.fromDate.fill(date);
    }

    async enterToDate(date){
        await this.toDate.fill(date);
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