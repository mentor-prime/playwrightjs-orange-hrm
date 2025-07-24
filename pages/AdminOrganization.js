const { expect } = require('@playwright/test');


class AdminOrganizationPage {
    constructor(page){
        this.page = page;
        this.organizationDropDown = this.page.locator('span.oxd-topbar-body-nav-tab-item:has-text("Organization")')
        this.organizationName = page.locator('.oxd-label.oxd-input-field-required');
        this.employeeCountText = page.locator('p.no-of-employees-value');
        this.registrationNumber = page.locator('div.oxd-grid-item:has(label:text("Registration Number")) input');
        this.taxIdField = this.page.locator('div.oxd-grid-item:has(label:text("Tax ID")) input');
        this.editToggleOnADminOrg = this.page.locator('input[type="checkbox"]');
        this.phone = this.page.locator("input[modelmodifiers='[object Object]']");
        this.fax = this.page.locator('input[name="fax"]');
        this.email = this.page.locator('input[placeholder="Email"]')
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
    async getEmployeeCount() {
        const countText = await this.employeeCountText.textContent();
        const count = parseInt(countText.trim(), 10);
        return count;
    }
    async verifyRegistrationNumberIsDisplayed() {
        await expect(this.registrationNumber).toBeVisible();
    }
    async verifyTaxIdValue() {
        await this.editToggleOnADminOrg.click();
        const taxIdValue = await this.taxIdField.inputValue();
        const taxID = parseInt(taxIdValue.trim(), 10);
        return taxID;
    }
    async verifyContactFields() {
        await this.editToggleOnADminOrg.click();
        const phoneValue = await this.phone.inputValue();
        const phoneNo = parseInt(phoneValue.trim(), 10);
        
        const faxValue = await this.fax.inputValue();
        const faxNo = parseInt(faxValue.trim(),10);
        
        return phoneNo, faxNo;
        
    }


}

module.exports = { AdminOrganizationPage };