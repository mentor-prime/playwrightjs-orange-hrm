import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { PerformancePage } from '../pages/Performance.js';
import { error } from 'console';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';
import { AdminJob } from '../pages/AdminJob.js';

let login;
let performance;
let adminUserManagement;
let adminOrganization;
let adminJob;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    performance = new PerformancePage(page);
    adminUserManagement = new AdminUserManagementPage(page);
    adminOrganization = new AdminOrganizationPage(page);
    adminJob = new AdminJob(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_PERFORMANCE_001: Verify Page Title and Header Elements', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
});


test('TC_PERFORMANCE_013 - Navigate to "KPIs" Sub-tab', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await performance.clickTopMenu('Configure');
    await performance.selectDropDownItem('KPIs');
});

test('TC_PERFORMANCE_014 -  Verify Page Title and Header Elements', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await performance.clickTopMenu('Configure');
    await performance.selectDropDownItem('KPIs');
    await performance.verifyPageHeader('Key Performance Indicators');
});

test('TC_PERFORMANCE_015 -  Verify Main Content Area Tabs', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await performance.clickTopMenu('Configure');
    await performance.selectDropDownItem('KPIs');
    await performance.verifyContentTabs();
});

test('TC_PERFORMANCE_016 - Verify Section Title and Add Button', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await performance.clickTopMenu('Configure');
    await performance.selectDropDownItem('KPIs');
    await performance.verifyContentTabs();
    await performance.verifyPageHeader('Key Performance Indicators');
});

test('TC_PERFORMANCE_017 - Search with Default Filters (No Job Title Selected)', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await performance.clickTopMenu('Configure');
    await performance.selectDropDownItem('KPIs');
    await performance.clickSearchButton();
});

test('TC_PERFORMANCE_018 - Reset Button Functionality', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await performance.clickTopMenu('Configure');
    await performance.selectDropDownItem('KPIs');
    await performance.clickJobDropDown('Account Assistant')
    await performance.clickResetButton();
});

test('TC_PERFORMANCE_020: Search by Job Title (No Matching Records)', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await performance.clickTopMenu('Configure');
    await performance.selectDropDownItem('KPIs');
    await performance.clickJobDropDown('VP - Client Services');
    await performance.clickSearchButton();
    await performance.verifyNoRecordsFound();
});

test('TC_PERFORMANCE_021: Click Add Button', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await performance.clickTopMenu('Configure');
    await performance.selectDropDownItem('KPIs');
    await performance.clickAddButton();
    await performance.assertKPIPage();
});

test('TC_PERFORMANCE_022: Verify Results Table Columns', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await performance.clickTopMenu('Configure');
    await performance.selectDropDownItem('KPIs');
    await performance.clickJobDropDown('VP - Client Services');
    await performance.clickSearchButton();
    await performance.assertJobTitle()
});

test('TC_PERFORMANCE_023: Verify "Records Found" Count Display', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await performance.clickTopMenu('Configure');
    await performance.selectDropDownItem('KPIs');
    await performance.clickSearchButton();
    await adminJob.verifyRecordsCount();
});