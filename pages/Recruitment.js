const { expect } = require('@playwright/test');
const { addAbortListener } = require('events');
const { constrainedMemory } = require('process');

class RecruitmentPage{
    constructor(page) {
        this.page = page;
        this.reccruitmentTab = this.page.locator("[href*='viewRecruitmentModule']");
        this.assertRecruitmentPage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module");
        this.vacancyNameField = this.page.locator('input.oxd-input.oxd-input--active').nth(1);
        this.hiringManagerField = this.page.locator('input[placeholder="Type for hints..."]').nth(0);
        this.emailField = this.page.locator('input[placeholder="Type here"]').nth(0);
        this.viewIcon = this.page.locator('.oxd-icon.bi-eye-fill');
        this.addbutton = this.page.getByRole('button', { name: ' Add' });
        this.EditVacancy = this.page.getByRole('row').getByRole('button').first();
        this.deleteVacancy = this.page.getByRole('row').getByRole('button').nth(1);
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

    async enterEmailField(email) {
        await this.emailField.fill(email);
    }

    async verifyRequiredFieldErrorByIndex(index, fieldName) {
        const error = this.page.locator('.oxd-input-field-error-message').nth(index);
        await expect(error, `Missing 'Required' error for ${fieldName}`).toBeVisible();
        await expect(error).toHaveText('Required');
    }

    async clickViewButton(index) {
        await this.viewIcon.nth(index).click();
    }    

    async searchByCandidateName(name) {
        await this.page.getByRole('textbox', { name: 'Type for hints...' }).fill(name);
        await this.page.getByRole('option', { name: name }).first().click();
    }

    async searchByKeywords(keyword) {
        await this.page.getByRole('textbox', { name: 'Enter comma seperated words...' }).fill(keyword);
    }

    async addCandidate() {
        await this.page.getByRole('button', { name: ' Add' }).click();
    }

    async addFirstName(name) {
        await this.page.getByRole('textbox', { name: 'First Name' }).fill(name);
    }

    async addLastName(name) {
        await this.page.getByRole('textbox', { name: 'Last Name' }).fill(name);
    }

    async addEmail(email) {
        await this.page.getByRole('textbox', { name: 'Type here' }).first().fill(email);
    }

    async addkeyword(word) {
        await this.page.getByRole('textbox', { name: 'Enter comma seperated words...' }).fill(word);
    }

    async clickAddbutton(){
        await this.addbutton.click();
    }

    async enterFirstName(text){
        await this.page.getByRole('textbox', { name: 'First Name' }).fill(text);
    }

    async enterLastName(text){
        await this.page.getByRole('textbox', { name: 'Last Name' }).fill(text);
    }

    async selectVacancyDropDown(text){
        await this.page.locator('form i').first().click();
        await this.page.getByRole('option', { name: text }).click();
    }

    async enterEmail(text){
        await this.page.getByRole('textbox', { name: 'Type here' }).first().fill(text);
    }
    
    async clickSaveButton(){
        await this.page.getByRole('button', { name: 'Save' }).click();
    }

    async clickCancelButton(){
        await this.page.getByRole('button', { name: 'Cancel' }).click();
    }

    async emailFieldError(){
        await this.page.getByText('Required', { exact: true }).isVisible();
        console.log("Required Email");
    }

    async clickEditVacancy(){
        await this.EditVacancy.click();
    }

    async clickEditToggle(){
        await this.page.locator('label').filter({ hasText: 'Edit' }).locator('span').click();
    }

    async candidateListVisible(){
        await this.page.locator('.orangehrm-container').isVisible();
    }

    async clickDeleteVacancy(){
        await this.deleteVacancy.click();
        await this.page.getByRole('button', { name: ' Yes, Delete' }).click(); 
        console.log("Record Deleted");
    }
    
    async cancelDeleteVacancy(){
        await this.deleteVacancy.click();
        await this.page.getByRole('button', { name: 'No, Cancel' }).click();
        console.log("Cancel Deleted");
    }
}

module.exports = { RecruitmentPage }