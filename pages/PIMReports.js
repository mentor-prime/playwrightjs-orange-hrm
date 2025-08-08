const { expect } = require('@playwright/test');


class PIMReportsPage {
    constructor(page) {
        this.page = page;
        this.Search = this.page.getByRole('textbox', { name: 'Type for hints...' });
        this.clickOpt = this.page.getByRole('option', { name: 'PIM Sample Report' }).locator('span');
    }

    async search(name) {
        await this.Search.fill(name);
    }

    async clickOnopt() {
        await this.clickOpt.click();
    }

    async clickOnReports(){
        await this.page.getByRole('link', { name: 'Reports' }).click();
    }

    async clickNameDropDown(){
        await this.page.getByRole('columnheader', { name: 'Name ' }).locator('i').first().click();
    }

     async sortReportsByName(order) {
        await this.page.getByRole('menu').getByText(order).click();
    }
}

module.exports = { PIMReportsPage };