const { expect } = require('@playwright/test');

class RecruitmentPage{
    constructor(page) {
        this.page = page;
        this.reccruitmentTab = this.page.locator("[href*='viewRecruitmentModule']");
        this.assertRecruitmentPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module");
    }

    async clickRecruitmentTab() {
        await this.reccruitmentTab.click();
    }
    async verifyRecruitmentPage(){
        await expect(this.assertRecruitmentPage).toHaveText('Recruitment');
    }
}

module.exports = { RecruitmentPage }