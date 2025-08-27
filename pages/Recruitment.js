const { expect } = require('@playwright/test');

class RecruitmentPage {
    constructor(page) {
        this.page = page;
        this.reccruitmentTab = this.page.locator("[href*='viewRecruitmentModule']");
        this.assertRecruitmentPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.errorMsgNumberRange = this.page.getByText('Should be a number between 1-999');
        this.alphabetErrorRange = this.page.getByText('Should be a numeric value');
        this.heading = this.page.getByRole('heading', { name: 'Candidates' });


    }

    async clickRecruitmentTab() {
        await this.reccruitmentTab.click();
    }
    async verifyRecruitmentPage() {
        await expect(this.assertRecruitmentPage).toHaveText('Recruitment');
    }

    async verifyNumberRangeError() {
        await expect(this.errorMsgNumberRange).toHaveText('Should be a number between 1-999');
    }

    async alphabetError() {
        await expect(this.alphabetErrorRange).toHaveText('Should be a numeric value');
    }
    async editJob(index, newValue) {
        const textbox = this.page.getByRole('textbox').nth(4);
        await textbox.dblclick();
        await textbox.fill(newValue);
    }
}

module.exports = { RecruitmentPage }