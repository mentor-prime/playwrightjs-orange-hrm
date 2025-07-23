import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/Dashboard.js';
import { Users } from '../test-data/logindata.js';

let dashboard;
let login;

test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    login = new LoginPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_DASHBOARD_001: Verify Dashboard Welcome Message', async () => {
    await dashboard.verifyWelcomeMessage();
});

test('TC_DASHBOARD_019: Navigate to "Buzz" Card', async () => {
    await dashboard.navigateToBuzzPage();
});

test('TC_DASHBOARD_020: Navigate to "Assign Leave" Icon ', async () => {
    await dashboard.navigateToAssignLeave();
});

test('TC_DASHBOARD_021: Verify "Leave List" Icon', async () => {
    await dashboard.navigateToLeaveList();
});

test('TC_DASHBOARD_022: Verify "Timesheets" Icon', async () => {
    await dashboard.navigateToTimesheet();
});