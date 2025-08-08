const { expect } = require('@playwright/test');


class PIMReportsPage {
    constructor(page) {
        this.page = page;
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