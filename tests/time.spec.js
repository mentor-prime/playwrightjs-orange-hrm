import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { TimePage } from '../pages/Time.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';

let login;
let time;
let adminOrganization;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    time = new TimePage(page);
    adminOrganization = new AdminOrganizationPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_TIME_001: Verify Navigation to Timesheets Module', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
});

test('TC_TIME_002: Search for Employee Timesheets (Admin/Supervisor View)', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.searchEmployee('manda');
    await time.clickViewButton();
});

test('TC_TIME_003: View Timesheets Pending Action', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickOnViewReports();
});

test('TC_TIME_004: Navigate to "My Timesheets"', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.myTimesheetNavigation();
});