const { expect } = require('@playwright/test');


class AdminOrganizationPage {
    constructor(page) {
        this.page = page;
        this.organizationDropDown = this.page.locator('span.oxd-topbar-body-nav-tab-item:has-text("Organization")')
        this.organizationName = page.locator('.oxd-label.oxd-input-field-required');
        this.editToggleOnADminOrg = this.page.locator('input[type="checkbox"]');
        this.editAddress1Field = this.page.locator('.oxd-input.oxd-input--active').nth(2);
        this.editAddress2Field = this.page.locator('.oxd-input.oxd-input--active').nth(3);
        this.editCityField = this.page.locator('.oxd-input.oxd-input--active').nth(4);
        this.editState = this.page.locator('.oxd-input.oxd-input--active').nth(5);
        this.editZip = this.page.locator('.oxd-input.oxd-input--active').nth(6);
        this.countryDropdownOption = (country) => this.page.locator(`div[role="listbox"] >> text=${country}`);
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.editNoteField = this.page.locator('.oxd-textarea oxd-textarea--active oxd-textarea--resize-vertical');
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
    async verifyUpdatingAddressInformation() {
        await this.editToggleOnADminOrg.check();
        await this.editAddress1Field.fill('123 Main St');
        await this.editAddress2Field.fill('Anytown');
        await this.editCityField.fill('New York');
        await this.editState.fill('NA');
        await this.editZip.fill('855');
        await this.page.locator('div.oxd-select-text-input').click();
        await this.countryDropdownOption('Benin').click();
        await this.saveButton.click();
    }
    async verifyUpdatingNoteField(){
        await this.editToggleOnADminOrg.check();
        await this.editNoteField.fill('Hi there');
        await this.saveButton.click();
    }

}

module.exports = { AdminOrganizationPage };