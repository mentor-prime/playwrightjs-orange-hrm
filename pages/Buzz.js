const { expect } = require('@playwright/test');

class BuzzPage{
    constructor(page) {
        this.page = page;
        this.buzzTab = this.page.locator("[href*='viewBuzz']");
        this.assertBuzzPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.postText = this.page.getByRole('textbox', { name: 'What\'s on your mind?' })
        this.postButton = this.page.getByRole('button', { name: 'Post', exact: true });
        this.saveSuccessToast = this.page.getByText('SuccessSuccessfully Saved', { exact: true });
        this.latestPost = this.page.locator("div.oxd-text.oxd-text--p.oxd-post-text");
    }

    async clickBuzzTab() {
        await this.buzzTab.click();
    }
    async verifyBuzzPage(){
        await expect(this.assertBuzzPage).toHaveText('Buzz');
    }

    async createPostText(text) {
        await this.postText.fill(text);
    }

    async clickOnPostButton() {
        await this.postButton.click();
    }

    async verifyPostTextCreated(text) {
        await expect(this.page.locator("div.oxd-text.oxd-text--p.oxd-post-text")).toHaveText(text);
    }

    async verifySuccessToast(successMessage) {
        await expect(this.saveSuccessToast).toBeVisible();
        await this.saveSuccessToast.waitFor({ state: "visible", timeout: 5000 });
        await expect(this.saveSuccessToast).toContainText(successMessage);
    }

    async checkLatestPost(text) {
        await expect(this.latestPost).toHaveText(text);
    }
}

module.exports = { BuzzPage }