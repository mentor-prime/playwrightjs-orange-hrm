const { expect } = require('@playwright/test');


class AdminOrganizationPage {
    constructor(page){
        this.page = page;
        this.organizationDropDown = this.page.locator('span.oxd-topbar-body-nav-tab-item:has-text("Organization")')
        this.organizationName = page.locator('.oxd-label.oxd-input-field-required');
    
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


}

module.exports = { AdminOrganizationPage };