import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { PerformancePage } from '../pages/Performance.js';
import { AdminJob } from '../pages/AdminJob.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';
import { PIMEmployeeListPage } from '../pages/PIMEmployeeList.js';

let login;
let performance;
let adminJob;
let adminUserManagement;
let pimEmployeeList;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    performance = new PerformancePage(page);
    adminJob = new AdminJob(page);
    adminUserManagement = new AdminUserManagementPage(page);
    pimEmployeeList = new PIMEmployeeListPage(page);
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

test('TC_PERFORMANCE_004: Search by Employee Name', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await pimEmployeeList.enterEmployeeName('John Doe');
    await adminUserManagement.clickSearchButton();
});

test('TC_PERFORMANCE_005: Search by Job Title', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await pimEmployeeList.selectDropdown(0);
    await pimEmployeeList.selectDropdownOption('Software Engineer');
    await adminUserManagement.clickSearchButton();
});