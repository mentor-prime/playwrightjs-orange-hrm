import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/Dashboard.js';
import { LeavePage } from '../pages/Leave.js';
import { Users } from '../test-data/logindata.js';

let dashboard;
let login;
let leave

test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    login = new LoginPage(page);
    leave = new LeavePage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_DASHBOARD_001: Verify Dashboard Welcome Message', async () => {
    await dashboard.verifyWelcomeMessage();
});

test('TC_DASHBOARD_011: Navigation to "Leave" Page', async () =>{
    await leave.clickleaveTab();
    await leave.verifyleavePage();
})