const { expect } = require('@playwright/test');

class AdminConfigurationPage {
    constructor(page) {
        this.page = page;
        this.mailSentAsField = this.page.locator("(//input[@class='oxd-input oxd-input--active'])[2]");
        this.SMTPPort = this.page.locator("body > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > form:nth-child(3) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > input:nth-child(1)");
        this.SMTPHost = this.page.locator("(//input[@class='oxd-input oxd-input--active'])[3]");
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

    async enterSMTPPort(port) {
        await this.SMTPPort.fill(port);
    }

    async enterSMTPHost(host) {
        await this.SMTPPort.fill(host);
    }

}

module.exports = { AdminConfigurationPage }