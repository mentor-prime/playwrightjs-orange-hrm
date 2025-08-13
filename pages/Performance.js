const { expect } = require('@playwright/test');
const { title } = require('process');

class PerformancePage {
    constructor(page) {
        this.page = page;
        this.performanceTab = this.page.locator("[href*='viewPerformanceModule']");
        this.assertPerformancePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.noRecordsFountd = this.page.locator('span:has-text("No Records Found")')
        this.addButton = this.page.getByRole('button', { name: ' Add' });
        this.leftNanigation = this.page.getByLabel('Sidepanel').locator('div').filter({ hasText: 'AdminPIMLeaveTimeRecruitmentMy' });
        this.tabConfigure = this.page.getByRole('listitem').filter({ hasText: 'Configure' });
        this.tabManageReviews = this.page.getByRole('listitem').filter({ hasText: 'Manage Reviews' });
        this.tabMyTrackers = this.page.getByRole('listitem').filter({ hasText: 'My Trackers' });
        this.tabEmployeeTrackers = this.page.getByRole('listitem').filter({ hasText: 'Employee Trackers' });
        this.viewButton = this.page.getByRole('button', { name: 'View' });
        this.dateErrorMsg = this.page.locator('.oxd-text.oxd-text--span.oxd-input-field-error-message.oxd-input-group__message')
    }

    async clickperformanceTab() {
        await this.performanceTab.click();
    }
  
    async verifyPerformancePage() {
        await expect(this.assertPerformancePage).toHaveText('Performance');
    }

    async selectDropDownItem(itemText) {
        await this.page.click(`ul.oxd-dropdown-menu >> text="${itemText}"`);
    }

    async clickTopMenu(menuItemText) {
        await this.page
            .locator(`nav[role='navigation'] li:has-text("${menuItemText}")`)
            .click();
    }

    async verifyPageHeader(title) {
        await this.page.getByRole('heading', { name: title });
    }

    async verifyContentTabs() {
        await expect(this.page.getByText('Manage Reviews')).toBeVisible();
        await expect(this.page.getByRole('link', { name: 'My Trackers' })).toBeVisible();
        await expect(this.page.getByRole('link', { name: 'Employee Trackers' })).toBeVisible();
        await expect(this.page.getByRole('button', { name: ' Add' })).toBeVisible();
    }

    async clickSearchButton() {
        await this.page.getByRole('button', { name: 'Search' }).click();
    }


    async clickJobDropDown(job_title) {
        await this.page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2).click();
        await this.page.getByRole('option', { name: job_title }).click();
    }


    async clickResetButton() {
        await this.page.getByRole('button', { name: 'Reset' }).click();
    }

    async verifyNoRecordsFound() {
        await expect(this.noRecordsFountd).toBeVisible();
    }

    async clickAddButton() {
        await this.addButton.click();
    }

    async assertKPIPage() {
        await expect (this.page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/performance/saveKpi');
    }

    async assertJobTitle() {
        const jobTitleITmanager = this.page.getByText('IT Manager').first();
        await expect(jobTitleITmanager).toBeVisible();
    }

    async verifyLeftNavigationMenu() {
        await expect(this.leftNanigation).toBeVisible();
    }

    async verifyContentTabs() {
        await expect(this.tabConfigure).toBeVisible();
        await expect(this.tabManageReviews).toBeVisible();
        await expect(this.tabMyTrackers).toBeVisible();
        await expect(this.tabEmployeeTrackers).toBeVisible();
    }

    async verifyAddButton() {
        const isVisible = await this.addButton.isVisible().catch(() => false);

        if (!isVisible) {
            console.log('Add button not found on the Performance page');
        } else {
            console.log('Add button is visible');
        }
    }

    async verifyViewButton() {
        await expect(this.viewButton).toBeVisible();
    }

    
    async selectCalender(elementIndex){
        const calendarIcon = this.page.locator('.oxd-icon.bi-calendar').nth(elementIndex);
        await calendarIcon.click();
    }

    async selectDate(selectedDate) {
        const date = await this.page.getByText(`${selectedDate}`, { exact: true }).click();
    }

    async verifyDateErrorMessage() {
        await expect(this.dateErrorMsg).toBeVisible();
    }
}

module.exports = { PerformancePage }