const { expect } = require('@playwright/test');

class AdminCorporateBrandingPage {
    constructor(page) {
        this.page = page;
        this.CorporateBranding = this.page.locator("//a[normalize-space()='Corporate Branding']");
        this.colorBoxes = this.page.locator('.oxd-color-input.oxd-color-input--active');
        this.inputFields = this.page.locator('.oxd-input.oxd-input--active');
        this.publishButton = this.page.getByText('Publish', { exact: true });

    }
    async clickCorporateBranding() {
        await this.CorporateBranding.click();
    }
    async assertCorporateBranndinPage() {
        await expect(this.CorporateBranding).toHaveText('Corporate Branding')
    }

    async enterColorByIndex(index, colorValue) {
        await this.colorBoxes.nth(index).click();
        await this.inputFields.nth(index).fill(colorValue);
    }

    async clickPublishButton() {
        await this.publishButton.click();
    }

}
module.exports = { AdminCorporateBrandingPage };