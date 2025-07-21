const { expect } = require('@playwright/test');

class AdminCorporateBrandingPage{
    constructor(page){
        this.page = page;
        this.CorporateBranding = this.page.locator("//a[normalize-space()='Corporate Branding']");

    }
    async clickCorporateBranding(){
        await this.CorporateBranding.click();
    }
    async assertCorporateBranndinPage(){
        await expect(this.CorporateBranding).toHaveText('Corporate Branding')
    }
}
module.exports = { AdminCorporateBrandingPage };