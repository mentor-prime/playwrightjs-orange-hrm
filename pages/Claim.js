const { expect } = require('@playwright/test');

class ClaimPage{
    constructor(page) {
        this.page = page;
        this.claimTab = this.page.locator("[href*='viewClaim']");
        this.assertClaimPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.claimTab = page.getByRole('link', { name: 'Claim' });
        this.assignClaimButton = page.getByRole('button', { name: ' Assign Claim' });
        this.typeHintsInput = page.getByRole('textbox', { name: 'Type for hints...' });
        this.dropdownIcon = page.locator('form i');
        this.medicalReimbursementOption = page.getByText('Medical Reimbursement');
        this.currencyOption = page.getByText('Pakistan Rupee');
        this.commentTextarea = page.locator('textarea');
        this.invalidMessage = page.getByText('Invalid');
        this.createButton = page.getByRole('button', { name: 'Create' });
    }

    async clickClaimTab() {
        await this.claimTab.click();
    }
    async verifyClaimPage(){
        await expect(this.assertClaimPage).toHaveText('Claim');
    }
    async clickAssignClaim() {
        await this.assignClaimButton.click();
    }

    async searchAndSelectHint(text) {
        await this.typeHintsInput.dblclick();
        await this.typeHintsInput.fill(text);
        await this.dropdownIcon.first().click();
    }

    async selectMedicalReimbursement() {
        await this.medicalReimbursementOption.click();
    }

    async selectCurrency() {
        await this.dropdownIcon.nth(1).click();
        await this.currencyOption.click();
    }

    async addComment(comment) {
        await this.commentTextarea.dblclick();
        await this.commentTextarea.fill(comment);
    }

    async clickCreateButton() {
        await this.createButton.click();
    }

    // Assertions
    async verifyInvalidMessageVisible() {
        await expect(this.invalidMessage).toBeVisible();
    }

}

module.exports = { ClaimPage }