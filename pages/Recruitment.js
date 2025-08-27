const { expect } = require('@playwright/test');

class RecruitmentPage{
    constructor(page) {
        this.page = page;
        this.reccruitmentTab = this.page.locator("[href*='viewRecruitmentModule']");
        this.assertRecruitmentPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module");
        this.vacancyNameField = this.page.locator('input.oxd-input.oxd-input--active').nth(1);
        this.hiringManagerField = this.page.locator('input[placeholder="Type for hints..."]').nth(0);
    } 

    async clickRecruitmentTab() {
        await this.reccruitmentTab.click();
    }
    async verifyRecruitmentPage(){
        await expect(this.assertRecruitmentPage).toHaveText('Recruitment');
    }

    async enterVacancyField(name) {
        await this.vacancyNameField.fill(name);
    }

    async enterHiringManagerField(name) {
        await this.hiringManagerField.fill(name);
    }

}

module.exports = { RecruitmentPage }