import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { PerformancePage } from '../pages/Performance.js';
import { AdminJob } from '../pages/AdminJob.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';

let login;
let performance;
let adminJob;
let adminUserManagement;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    performance = new PerformancePage(page);
    adminJob = new AdminJob(page);
    adminUserManagement = new AdminUserManagementPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_PERFORMANCE_001: Verify Page Title and Header Elements', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
})

test('TC_PERFORMANCE_002: Verify Main Content Area Tabs and Sub-tabs', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
});

test('TC_PERFORMANCE_003: Search with Default Filters (No Records Found)', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await adminUserManagement.clickSearchButton();
    await adminJob.verifyRecordsCount();
});