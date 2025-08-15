const { expect } = require('@playwright/test');

class LeavePage{
    constructor(page) {
        this.page = page;
        this.leaveTab = this.page.locator("[href*='viewLeaveModule']");
        this.assertleavePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
        this.fromDateCalendarIcon = page.locator('div:nth-child(2) > .oxd-input-group > div:nth-child(2) .oxd-icon.bi-calendar');
        this.toDateCalendarIcon = page.locator('[placeholder="To Date"] ~ .oxd-icon.bi-calendar');
        this.datePickerDay = (day) => page.getByText(day, { exact: true });
        this.monthDropdown = page.locator('.oxd-calendar-selector-month');
        this.yearDropdown = page.locator('.oxd-calendar-selector-year');
        this.applyButton = page.getByRole('button', { name: 'Apply' });
        this.validationMessage = page.getByText('To date should be after from', { exact: true });
    }

    async clickleaveTab() {
        await this.leaveTab.click();
    }
    async verifyleavePage(){
        await expect(this.assertleavePage).toHaveText('Leave');
    }

    async selectDate(fieldIndex, dateString) {
        const [year, month, day] = dateString.split('-');
        await this.page.locator('form i').nth(fieldIndex).click();
        await this.page.locator('.oxd-date-input-calendar .oxd-calendar-selector-year').click();
        await this.page.getByText(year, { exact: true }).click();
        await this.page.locator('.oxd-date-input-calendar .oxd-calendar-selector-month').click();
        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        await this.page.getByText(monthNames[parseInt(month) - 1], { exact: true }).click();
        await this.page.getByText(day.replace(/^0/, ''), { exact: true }).click();
    }

    async verifyDateValidationError(expectedMsg) {
        await expect(this.validationMessage).toBeVisible();
        await expect(this.validationMessage).toHaveText(expectedMsg);
    }

}

module.exports = { LeavePage }