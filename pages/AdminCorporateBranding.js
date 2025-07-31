const { expect } = require('@playwright/test');

class AdminCorporateBrandingPage {
<<<<<<< HEAD
  constructor(page) {
    this.page = page;
    this.CorporateBranding = this.page.locator("//a[normalize-space()='Corporate Branding']");
    this.colorBoxes = this.page.locator('.oxd-color-input.oxd-color-input--active');
    this.inputFields = this.page.locator('.oxd-input.oxd-input--active');
    this.publishButton = this.page.getByText('Publish', { exact: true });
    this.wrongFileErrorMsg = this.page.locator('span.oxd-input-field-error-message');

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
=======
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
>>>>>>> e14191fd2fcd302f72c61b3d5272354a442b329d

  async verifyLogoUpload() {
    const path = require('path');
    const filePath = path.resolve(__dirname, '../test-data/logo.png');
    await this.page.setInputFiles('input[type="file"]', filePath);
  }
  
  async uploadLogoInTextFormatFileType() {
    const path = require('path');
    const filePath = path.resolve(__dirname, '../test-data/Contourtrainee.txt');
    await this.page.setInputFiles('input[type="file"]', filePath);
  }

}
module.exports = { AdminCorporateBrandingPage };