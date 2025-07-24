const { expect } = require('@playwright/test');


class AdminOrganizationPage {
    constructor(page) {
        this.page = page;
        this.organizationDropDown = this.page.locator('span.oxd-topbar-body-nav-tab-item:has-text("Organization")')
        this.organizationName = page.locator('.oxd-label.oxd-input-field-required');
        this.generalInfoEditToggle = page.locator(".oxd-switch-input.oxd-switch-input--active.--label-left");
        this.phoneField = page.locator("input[modelmodifiers='[object Object]']");
        this.faxField = page.locator("(//input[@class='oxd-input oxd-input--active'])[6]");
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.organizationLocationField = page.locator("div[class='oxd-grid-3 orangehrm-full-width-grid'] div:nth-child(1) div:nth-child(1) div:nth-child(2) input:nth-child(1)");
        this.locationSearchButton = page.getByRole('button', { name: 'Search' });
        this.recordFound = page.locator("//span[normalize-space()='(1) Record Found']");
        this.locationCity = page.locator("(//input[@class='oxd-input oxd-input--active'])[3]");
        this.noRecordFound = page.locator("//span[normalize-space()='No Records Found']");
    }

    async selectDropDownItem(itemText) {
        await this.page.click(`ul.oxd-dropdown-menu >> text="${itemText}"`);
    }
    async clickTopMenu(menuItemText) {
        await this.page.locator(`nav[role='navigation'] li:has-text("${menuItemText}")`).click();
    }
    async clickOrganization() {
        await this.organizationDropDown.click();
    }
    async verifyOrganizationName() {
        await expect(this.organizationName).toBeVisible();
    }
    async clickEditToggle() {
        await this.generalInfoEditToggle.click();
    }
    async clickAndEnterPhoneNum(value) {
        await this.phoneField.fill(value);
    }
    async clickAndEnterFaxNum(num) {
        await this.faxField.fill(num);
    }
    async clickSaveButton() {
        await this.saveButton.click();
    }
    async EnterLocationName(value) {
        await this.organizationLocationField.fill(value);
    }
    async clickSearchButton() {
        await this.locationSearchButton.click();
    }

    async EnterLocationCity(value) {
        await this.locationCity.fill(value);
    }

    async getRecordCount() {
        const text = await this.recordFound.textContent().catch(() => null);
        const match = text?.match(/\d+/);
        const count = match ? +match[0] : 0;

        if (count > 0) {
            console.log(`Record count found: ${count}`);
        } else {
            console.log("No Records Found");
        }

        return count;
    }

    async isNoRecordFoundVisible() {
         await this.noRecordFound.isVisible();
    }


}

module.exports = { AdminOrganizationPage };