const { expect } = require('@playwright/test');

class AdminConfigurationPage {
    constructor(page){
        this.page = page;
    }

    async verifySectionHeading(expectedText) {
        const headingLocator = this.page.locator(`text="${expectedText}"`);
        await expect(headingLocator).toBeVisible();
  }

    
}

module.exports = { AdminConfigurationPage }