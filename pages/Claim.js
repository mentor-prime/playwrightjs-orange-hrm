const { expect } = require('@playwright/test');

class ClaimPage{
    constructor(page) {
        this.page = page;
        this.claimTab = this.page.locator("[href*='viewClaim']");
        this.assertClaimPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.recordsContainer = this.page.locator('.orangehrm-container');
    }

    async clickClaimTab() {
        await this.claimTab.click();
    }
    async verifyClaimPage(){
        await expect(this.assertClaimPage).toHaveText('Claim');
    }

    async clickCreateButton(){
        await this.page.getByRole('button', { name: 'Create' }).click();
    }

    async eventErrorMessage(){
        await expect(this.page.getByText('Required').first()).toBeVisible();
    }

    async CurrencyErrorMessage(){
        await expect(this.page.getByText('Required').nth(1)).toBeVisible();
    }

    async clickEventNameDropDown(){
        await this.page.locator('form i').first().click();
    }

    async selectDropDownOption(value) {
        await this.page.getByRole('option', { name: value }).click();
    }

    async verifySelectedEvent(value){
        const cellText = await this.page.getByRole('cell', { name: value }).locator('span').textContent();
        console.log(cellText);
    }

    async clickStatusDropDown(){
        await this.page.locator('form i').nth(1).click();
    }

    async verifyRecordContainer(){
        await expect(this.recordsContainer).toBeVisible();
    }

}

module.exports = { ClaimPage }