import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/Dashboard.js';
import { Users } from '../test-data/logindata.js';
import { PerformancePage } from '../pages/Performance.js';
import { DirectoryPage } from '../pages/Directory.js';
let dashboard;
let login;
let performance;
let directory;

test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    login = new LoginPage(page);
    performance = new PerformancePage(page);
    directory = new DirectoryPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_DASHBOARD_001: Verify Dashboard Welcome Message', async () => {
    await dashboard.verifyWelcomeMessage();
});

test('TC_DASHBOARD_015: Navigation to Performance Page',async () =>{
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
});

test('TC_DASHBOARD_016: Navigation to "Directory" Page',async () =>{
    await directory.clickdirectoryTab();
    await directory.verifydirectoryPage();
});