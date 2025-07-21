const { expect } = require('@playwright/test');
import { Users } from '../test-data/logindata.js';

class ResetPasswordPage {
    constructor(page) {
        this.page = page;

        this.userNameInput = this.page.locator("input[placeholder='Username']");
        this.submitButton = this.page.locator('button[type="submit"]');
        this.successMessage = this.page.locator('.oxd-text.oxd-text--h6.orangehrm-forgot-password-title');
        this.forgetPassword = this.page.locator('.oxd-text.oxd-text--p.orangehrm-login-forgot-header');
    }

    async clickForgetPassword() {
        await this.forgetPassword.click();
    }

    async enterUserName(userName) {
        await this.userNameInput.fill(userName);
    }

    async clickSubmitButton() {
        await this.submitButton.click();
    }

    async getSuccessMessage() {
        await expect(this.successMessage).toContainText('Reset Password link sent successfully');
    }
}

module.exports = { ResetPasswordPage };