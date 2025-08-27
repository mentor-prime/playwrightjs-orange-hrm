const { expect } = require('@playwright/test');

class RecruitmentPage{
    constructor(page) {
        this.page = page;
        this.reccruitmentTab = this.page.locator("[href*='viewRecruitmentModule']");
        this.assertRecruitmentPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
    }

    async clickRecruitmentTab() {
        await this.reccruitmentTab.click();
    }
    async verifyRecruitmentPage(){
        await expect(this.assertRecruitmentPage).toHaveText('Recruitment');
    }

    async searchByCandidateName(name) {
        await this.page.getByRole('textbox', { name: 'Type for hints...' }).fill(name);
        await this.page.getByRole('option', { name: name }).first().click();
    }

    async searchByKeywords(keyword) {
        await this.page.getByRole('textbox', { name: 'Enter comma seperated words...' }).fill(keyword);
    }
}

module.exports = { RecruitmentPage }