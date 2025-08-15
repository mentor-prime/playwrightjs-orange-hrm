
const { expect } = require('@playwright/test');

class MyInfoPage{
    constructor(page) {
        this.page = page;
        this.myInfoTab = this.page.locator("[href*='viewMyDetails']");
        this.assertMyInfoPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module");
        this.salaryTab = this.page.locator("[href*='viewSalaryList']");
        this.qualificationTab = this.page.locator("[href*='viewQualifications']");
        this.addExperienceTab = this.page.locator('.oxd-button').first();
        this.companyNameinput = this.page.locator('form').getByRole('textbox').first();
        this.jobTitleInput = this.page.locator('form').getByRole('textbox').nth(1);
        this.addEducationTab = this.page.locator('.oxd-button').nth(1);
        this.educationLevelDropdown = this.page.locator('form i').first();
        
    }

    async clickMyInfoTab() {
        await this.myInfoTab.click();
    }
    async verifyMyInfoPage(){
        await expect(this.assertMyInfoPage).toHaveText('PIM');
    }

    async clickSalaryTab() {
        await this.salaryTab.click();
    }

    async clickQualificationTab() {
        await this.qualificationTab.click();
    }

    async clickAddExperienceTab() {
        await this.addExperienceTab.click();
    }

    async fillExperienceDetails(companyName, jobTitle) {
        await this.companyNameinput.fill(companyName);
        await this.jobTitleInput.fill(jobTitle);
    }

    async clickAddEducationTab() {
        await this.addEducationTab.click();
    }

    async selectEducationLevel(level) {
        await this.educationLevelDropdown.click();
        await this.page.locator(`text=${level}`).click();
    }

}

module.exports = { MyInfoPage }