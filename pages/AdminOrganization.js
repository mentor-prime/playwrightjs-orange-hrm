const { expect } = require('@playwright/test');


class AdminOrganizationPage {
    constructor(page) {
        this.page = page;
        this.organizationDropDown = this.page.locator('span.oxd-topbar-body-nav-tab-item:has-text("Organization")')
        this.organizationName = page.locator('.oxd-label.oxd-input-field-required');
        this.generalInfoEditToggle = page.locator(".oxd-switch-input.oxd-switch-input--active.--label-left");
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.noOfEmployee = page.locator('.no-of-employees-value');
        this.successToast = page.locator('.oxd-toast-content');
        this.registrationNumber = page.getByRole('textbox', { name: 'Search' })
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
        await this.generalInfoEditToggle.check();
    }
    async clickSaveButton() {
        await this.saveButton.click();
    }
    async verifyNoOfEmployee() {
        await expect(this.noOfEmployee).toBeVisible();
    }
    async verifySuccessToast() {
        await expect(this.successToast).toBeVisible();
        await this.successToast.waitFor({ state: 'visible', timeout: 5000 });
        await expect(this.successToast).toContainText('Success');
    }
    async fillRegistrationNumber(RegistrationNumber) {
        await (this.registrationNumber).fill(RegistrationNumber);
    }
    async editFieldByLabel(labelText, data) {
        const fieldLocator = this.page.locator(`.oxd-input-group:has-text("${labelText}") input`);
        await expect(fieldLocator).toBeEditable();
        console.log(`Field with label "${labelText}" is Editable.`);
        await fieldLocator.fill(data);
        console.log('data:', data);
    }
}

module.exports = { AdminOrganizationPage };