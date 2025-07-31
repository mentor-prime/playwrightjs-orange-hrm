const { expect } = require('@playwright/test');

class AdminConfigurationPage {
    constructor(page) {
        this.page = page;
        this.mailSentAsField = this.page.locator("(//input[@class='oxd-input oxd-input--active'])[2]");
    }

    async verifySectionHeading(expectedText) {
        const headingLocator = this.page.locator(`text="${expectedText}"`);
        await expect(headingLocator).toBeVisible();
    }

    async enterMailInConfiguration(email) {
        await this.mailSentAsField.fill(email);
    }

    async clickMailMethod(methodType) {
  await this.page.locator(`//label[normalize-space()='${methodType}']`).click();
}


}

module.exports = { AdminConfigurationPage }