const { expect } = require('@playwright/test');

class AdminNationalityPage {
    constructor(page){
        this.page = page;
        this.clickNationalities = this.page.locator("//a[normalize-space()='Nationalities']");
        this.table = this.page.locator("div[role='table']");

    }
    async clickOnNationalities(){
        await this.clickNationalities.click();
    }
    async assertNationalitiesTable(){
        await expect(this.table).toBeVisible();
    }




}

module.exports = {AdminNationalityPage}