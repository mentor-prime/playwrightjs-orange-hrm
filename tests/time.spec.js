import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { TimePage } from '../pages/Time.js';

let login;
let time;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    time = new TimePage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_TIME_001: Verify Navigation to Timesheets Module', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
});

test('TC_TIME_005: Navigate Timesheet Periods in "My Timesheets', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Timesheets");
    await time.selectDropDownItem("My Timesheets");
    await time.clickBackwardDateButton();
    await time.clickForwardDateButton();
});