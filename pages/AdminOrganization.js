const { expect } = require('@playwright/test');


class AdminOrganizationPage {
    constructor(page){
        this.page = page;
        this.organizationDropDown = this.page.locator('span.oxd-topbar-body-nav-tab-item:has-text("Organization")')
        this.organizationName = page.locator('.oxd-label.oxd-input-field-required');
        this.generalInfoEditToggle = page.locator(".oxd-switch-input.oxd-switch-input--active.--label-left");
        this.phoneField = page.locator("input[modelmodifiers='[object Object]']");
        this.faxField = page.locator("(//input[@class='oxd-input oxd-input--active'])[6]");
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async  selectDropDownItem( itemText) {
        await this.page.click(`ul.oxd-dropdown-menu >> text="${itemText}"`);
    }
    async clickTopMenu(menuItemText) {
        await this.page.locator(`nav[role='navigation'] li:has-text("${menuItemText}")`).click();
    }
    async clickOrganization(){
        await this.organizationDropDown.click();
    }
    async verifyOrganizationName() {
        await expect(this.organizationName).toBeVisible();
    }
    async clickEditToggle(){
        await this.generalInfoEditToggle.click();
    }
    async clickAndEnterPhoneNum(value){
        await this.phoneField.fill(value);
    }
    async clickAndEnterFaxNum(num){
        await this.faxField.fill(num);
    }
    async clickSaveButton() {
        await this.saveButton.click();
    }


}

module.exports = { AdminOrganizationPage };