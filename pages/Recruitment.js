const { expect } = require('@playwright/test');

class RecruitmentPage {
    constructor(page) {
        this.page = page;
        this.reccruitmentTab = this.page.locator("[href*='viewRecruitmentModule']");
        this.assertRecruitmentPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.errorMsgNumberRange = this.page.getByText('Should be a number between 1-999');
        this.alphabetErrorRange = this.page.getByText('Should be a numeric value');
        this.heading = this.page.getByRole('heading', { name: 'Candidates' });
        this.candidateColumn = this.page.getByRole('columnheader', { name: 'Candidate ' });
        this.invalidMessage = this.page.getByText('Invalid');
        this.searchBtn = this.page.getByRole('button', { name: 'Search' });
        this.nameField = this.page.getByRole('textbox', { name: 'Type for hints...' });
        this.rejectBtn = this.page.getByRole('button', { name: 'Reject' });
        this.viewButton = this.page.locator('.oxd-icon.bi-eye-fill');
        this.addButton = this.page.getByRole('button', { name: ' Add ' });
        this.nameInput = this.page.getByRole('textbox', { name: 'First Name' });
        this.middleNameInput = this.page.getByRole('textbox', { name: 'Middle Name' });
        this.lastNameInput = this.page.getByRole('textbox', { name: 'Last Name' });
        this.emailInput = this.page.locator("input[placeholder='Type here']").first();
        this.contactNoInput = this.page.locator("input[placeholder='Type here']").nth(1);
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

    async invalidError() {
        await expect(this.invalidMessage).toHaveText('Invalid');
    }

    async verifyCandidatesPage() {
        await expect(this.heading).toHaveText('Candidates');
        await expect(this.candidateColumn).toBeVisible();
    }

    async searchByCandidateName(name) {
        await this.nameField.click();
        await this.nameField.fill(name);
        await this.page.getByRole('option', { name }).first().click();
        await this.searchBtn.click();
        await expect(this.page.getByRole('cell', { name })).toBeVisible();
    }

    async filterByStatus(status) {
        await this.page.locator('div:nth-child(4) .oxd-select-wrapper .oxd-icon').click();
        await this.page.getByRole('option', { name: status }).click();
        await this.searchBtn.click();
    }

    async clickReject() {
        await this.rejectBtn.click();
    }
    async clickViewButton(index) {
        await this.viewButton.nth(index).click();
    }

    async clickAddButton() {
        await this.addButton.click();
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }
    async enterContactNo(contactNo) {
        await this.contactNoInput.fill(contactNo);
    }
    async enterName(name) {
        await this.nameInput.fill(name);
    }
    async enterMiddleName(middleName) {
        await this.middleNameInput.fill(middleName);
    }
    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    async searchCandidateByName(name) {
        await this.nameField.click();
        await this.nameField.fill(name);
        await this.searchBtn.click();
    }

}

module.exports = { RecruitmentPage }