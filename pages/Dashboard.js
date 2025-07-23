const { expect } = require('@playwright/test');

class DashboardPage {
    constructor(page) {
        this.page = page;
        this.welcomeMessage = this.page.locator("img[alt='client brand banner']");
        this.searchField = this.page.locator("input[placeholder='Search']");
        this.assertSearchInput = this.page.locator(".oxd-main-menu-item");
        this.activeMenu = this.page.locator(".oxd-main-menu-item.active");
        this.pageHeading = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module");
    }

    async verifyWelcomeMessage() {
        await expect(this.welcomeMessage).toBeVisible();
    }

    async clickSearchField() {
        await this.searchField.click();
    }
    async typeInSearchField(value) {
        await this.searchField.fill(value);
    }
    async verifySearchInput(expectedText) {
        await expect(this.assertSearchInput).toContainText(expectedText);
    }

    menuItems(menuName) {
        return this.page.locator('span.oxd-main-menu-item--name', { hasText: menuName });
    }

    async clickMenuItem(menuName) {
        await this.menuItems(menuName).click();
    }

    async verifyMenuItemIsActive(menuName) {
        await expect(this.activeMenu).toHaveText(menuName);
    }

    async verifyPageHeading(expectedHeading) {
        await expect(this.pageHeading).toHaveText(expectedHeading);
}

}

module.exports = { DashboardPage };