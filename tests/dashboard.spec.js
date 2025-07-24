import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/Dashboard.js';
import { Users } from '../test-data/logindata.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';
import { PerformancePage } from '../pages/Performance.js';
import { DirectoryPage } from '../pages/Directory.js';
import { MaintenancePage } from '../pages/Maintenance.js';
import { ClaimPage } from '../pages/Claim.js';

let dashboard;
let login;
let performance;
let directory;
let maintenance;
let claim;

test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    login = new LoginPage(page);
    performance = new PerformancePage(page);
    directory = new DirectoryPage(page);
    maintenance = new MaintenancePage(page);
    claim = new ClaimPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_DASHBOARD_001: Verify Dashboard Welcome Message', async () => {
    await dashboard.verifyWelcomeMessage();
});

test('TC_DASHBOARD_007 - Search Field Functionality', async () => {
    await dashboard.clickSearchField();
    await dashboard.typeInSearchField('Dashboard');
    await dashboard.verifySearchInput('Dashboard');

});

test('TC_DASHBOARD_008 - "Dashboard" Menu Item Active State', async () => {
    await dashboard.clickMenuItem('Admin');
    await dashboard.verifyMenuItemIsActive('Admin');
});

test("TC_DASHBOARD_009 - Navigation to Admin Page", async () => {
    await dashboard.clickMenuItem('Admin');
    await dashboard.verifyPageHeading('Admin');
});

test("TC_DASHBOARD_010 - Navigation to PIM Page", async () => {
    await dashboard.clickMenuItem('PIM');
    await dashboard.verifyPageHeading('PIM');
});

test("TC_DASHBOARD_031 - Settings Icon Functionality", async () => {
    await dashboard.clickWidgetSettingsIcon();
    await dashboard.verifySettingsMenuVisible();
});

test("TC_DASHBOARD_032 - Pie Chart Display", async () => {
    await dashboard.verifyPieChartVisible();
});

test("TC_DASHBOARD_033 -Pending Self Review Link", async () => {
    await dashboard.handlePendingSelfReview();
});

test("TC_DASHBOARD_034 - Candidate to Interview Link", async () => {
    await dashboard.handleCandidateInterviewLink();
});

test('TC_DASHBOARD_015: Navigation to Performance Page',async () =>{
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
});

test('TC_DASHBOARD_016: Navigation to "Directory" Page',async () =>{
    await directory.clickdirectoryTab();
    await directory.verifydirectoryPage();
});

test('TC_DASHBOARD_017: Navigation to "Maintenance" Page',async () =>{
    await maintenance.clickmaintenanceTab();
    await maintenance.verifyAdmin();
    await login.enterPassword(Users.password);
    await maintenance.clickConfirm();
    await maintenance.verifymaintenancePage();
});

test('TC_DASHBOARD_018: Navigation to "Claim" Page',async () =>{
    await claim.clickClaimTab();
    await claim.verifyClaimPage();
});
