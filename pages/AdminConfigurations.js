const { expect } = require('@playwright/test');

class AdminConfigurationPage {
    constructor(page) {
        this.page = page;
        this.mailSentAsField = this.page.locator("(//input[@class='oxd-input oxd-input--active'])[2]");
        this.SMTPPort = this.page.locator("body > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > form:nth-child(3) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > input:nth-child(1)");
        this.SMTPHost = this.page.locator("(//input[@class='oxd-input oxd-input--active'])[3]");
        this.sendTestMailToggle = this.page.locator('span.oxd-switch-input').nth(1);
        this.TestEmailAddressField = this.page.locator('.oxd-input-group:has-text("Test Email Address") input.oxd-input');
        this.testMailSuccessToast = this.page.getByText('SuccessTest Email Sent', { exact: true });
        this.saveSuccessToast = this.page.getByText('SuccessSuccessfully Saved', { exact: true });
        this.resetDefaultButton = this.page.getByText(' Reset ', { exact: true });
        this.pathToSendEmail = page.locator('.sendmail-path-value');
        this.translateIcon = this.page.locator('.oxd-icon.bi-translate');
        this.languageName = this.page.locator("(//input[@class='oxd-input oxd-input--active'])[2]");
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

    async toggleSendTestMailSwitch() {
        await this.sendTestMailToggle.click();
    }

    async fillTestEmailAddress(emailAddress) {
        await this.TestEmailAddressField.fill(emailAddress);
    }

    async verifySuccessToastOnSendTestMail() {
        await expect(this.testMailSuccessToast).toBeVisible();
        await this.testMailSuccessToast.waitFor({ state: "visible", timeout: 5000 });
        await expect(this.testMailSuccessToast).toContainText("SuccessTest Email Sent");
    }

    async verifySuccessToast() {
        await expect(this.saveSuccessToast).toBeVisible();
        await this.saveSuccessToast.waitFor({ state: "visible", timeout: 5000 });
        await expect(this.saveSuccessToast).toContainText("SuccessSuccessfully Saved");
    }

    async clickResetDefaultButton() {
        await this.resetDefaultButton.click();
        console.log("Reset Button is clicked");
    }

    async verifyVisibilityOfPathToSendEmail() {
        await expect(this.pathToSendEmail).toBeVisible();
    }

    async clickTranslateIconByIndex(index) {
        const icon = this.translateIcon.nth(index);
        await icon.click();
        console.log(`Clicked translate icon at index: ${index}`);
    }


    async printLanguageValue() {
        await this.languageName.waitFor({ state: 'visible' });
        const value = await this.languageName.inputValue();
        console.log(`Language Package: ${value}`);
    }


}

module.exports = { AdminConfigurationPage }