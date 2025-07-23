const { expect } = require('@playwright/test');

class DashboardPage {
    constructor(page) {
        this.page = page;
        this.welcomeMessage = this.page.locator("img[alt='client brand banner']");
        this.searchField = this.page.locator("input[placeholder='Search']");
        this.assertSearchInput = this.page.locator(".oxd-main-menu-item");
        this.activeMenu = this.page.locator(".oxd-main-menu-item.active");
        this.pageHeading = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module");
        this.widgetSettingsIcon = this.page.locator(".oxd-icon.bi-gear-fill.orangehrm-leave-card-icon");
        this.widgetSettingsMenu = this.page.locator(".oxd-input-group.oxd-input-field-bottom-space");
        this.pieChart = page.locator("body > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1)");
        this.pieChartHeading = this.page.locator("//p[normalize-space()='Employee Distribution by Sub Unit']");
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

    async clickWidgetSettingsIcon() {
        await expect(this.widgetSettingsIcon).toBeVisible();
        await this.widgetSettingsIcon.click();
    }

    async verifySettingsMenuVisible() {
        await expect(this.widgetSettingsMenu).toBeVisible();
    }

    async verifyPieChartVisible() {
        await expect(this.pieChartHeading).toBeVisible();
        await expect(this.pieChart).toBeVisible();
    }

}

module.exports = { DashboardPage };