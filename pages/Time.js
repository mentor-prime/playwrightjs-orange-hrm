const { expect } = require('@playwright/test');

class TimePage {
    constructor(page) {
        this.page = page;
        this.timeTab = this.page.locator("[href*='viewTimeModule']");
        this.assertTimePage = this.page.locator(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-level")
        this.editButton = this.page.getByRole('button', { name: 'Edit' });
        this.projectField = this.page.getByRole('textbox', { name: 'Type for hints...' });
        this.activityDropDown = this.page.getByRole('cell', { name: '-- Select -- ' }).locator('i');
        this.calendarIcon = page.locator('form i').first();
        this.dateCell = (day) => page.getByText(day, { exact: true }); // dynamic date
        this.timeTextbox = page.getByRole('textbox', { name: 'hh:mm' });
        this.amPmRadio = (period) => page.locator(`input[name="pm"][value="${period}"]`); // if AM/PM is radio/checkbox
        this.noteField = page.getByRole('textbox', { name: 'Type here' });
        this.inButton = page.getByRole('button', { name: 'In' });
        this.outButton = page.getByRole('button', { name: 'Out' });
        this.successMsg = page.getByText('SuccessSuccessfully Saved');
        this.errormsg = this.page.locator('span.oxd-input-field-error-message.oxd-input-group__message');
        this.employeeName = this.page.getByRole('textbox', { name: 'Type for hints...' });
        this.viewReportButton = this.page.getByRole('listitem').filter({ hasText: 'Reports' });

    }

    async clickTimeTab() {
        await this.timeTab.click();
    }
    async verifyTimePage() {
        await expect(this.assertTimePage).toHaveText('Timesheets');
    }

    async selectDropDownItem(itemText) {
        await this.page.click(`ul.oxd-dropdown-menu >> text="${itemText}"`);
    }

    async clickTopMenu(menuItemText) {
        await this.page
            .locator(`nav[role='navigation'] li:has-text("${menuItemText}")`)
            .click();
    }

    async clickBackwardDateButton() {
        await this.page.locator('form').getByRole('button', { name: '' }).click();
    }

    async clickForwardDateButton() {
        await this.page.getByRole('button', { name: '' }).click();
    }

    async clickEditButton() {
        await this.editButton.click();
    }

    async projectInputField(name) {
        await this.projectField.fill(name)
        await this.page.getByText('Internal - General HR Tasks').click();
    }

    async clickActivityDropDown() {
        await this.activityDropDown.click();
    }

    async selectOption(optionName) {
        await this.page.getByRole('option', { name: optionName }).click();
    }



    async selectDate(day) {
        if (!day) {
            // Random day from 1 to 28 to avoid month-end issues
            day = Math.floor(Math.random() * 28) + 1;
        }
        await this.calendarIcon.click();
        await this.dateCell(day.toString()).click();
    }

    async setTime(time) {
        await this.timeTextbox.click();
        await this.timeTextbox.fill(time);
    }

    async addNote(note) {
        await this.noteField.click();
        await this.noteField.fill(note);
    }

    async punchIn(note) {
        const randomTime = getRandomTime(8, 11); // Morning hours for punch in
        await this.addNote(note);
        await this.setTime(randomTime);
        await this.inButton.click();
        await expect(this.successMsg).toBeVisible();
    }

    async punchOut(note) {
        const randomTime = getRandomTime(15, 20); // Afternoon/evening for punch out
        await this.addNote(note);
        await this.setTime(randomTime);
        await this.outButton.click();
        await expect(this.successMsg).toBeVisible();
    }

    async verifyErrorMessage(expectedMessage) {
        await expect(this.errormsg).toHaveText(expectedMessage);
    }
    
    async assertEmployeeReportPage(){
      await expect (this.page).toHaveURL(/.*employeeReport/);
    }

    async addEmployeeName(name) {
        await this.employeeName.fill(name);
        await this.page.getByText(name).click();
    }
    
}
function getRandomTime(startHour = 8, endHour = 18) {
    let hour = Math.floor(Math.random() * (endHour - startHour + 1)) + startHour;
    let minute = Math.floor(Math.random() * 60);

    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    const minuteStr = minute.toString().padStart(2, '0');

    return `${hour}:${minuteStr} ${ampm}`;
}
module.exports = { TimePage }