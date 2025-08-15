const { expect } = require('@playwright/test');

class ClaimPage{
    constructor(page) {
        this.page = page;
        this.claimTab = this.page.locator("[href*='viewClaim']");
        this.assertClaimPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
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
}

module.exports = { ClaimPage }