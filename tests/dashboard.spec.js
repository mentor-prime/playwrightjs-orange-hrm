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

test('TC_DASHBOARD_003: "Upgrade" Button Functionality',async()=>{
    await dashboard.verifyUpgradeFunctionality();
});

test('TC_DASHBOARD_004: ""Test User" Dropdown Menu',async()=>{
    await dashboard.verifyUsersDropdownTab();
});

test('TC_DASHBOARD_005: ""Test User" Dropdown - Logout',async()=>{
    await dashboard.verifyUsersDropdownTab();
    await dashboard.verifyLogout();
});

test('TC_DASHBOARD_006: "Help Icon Functionality',async()=>{
    await dashboard.verifyHelpIcon();
});

test('TC_DASHBOARD_027: "User Avatar/Image Display',async()=>{
    await dashboard.verifyAvatorOnWidget();
});

test('TC_DASHBOARD_028: "Widget Title Display',async()=>{
    await dashboard.verifyWidgetTitle();
});

test('TC_DASHBOARD_029: "Data Display (if employees are on leave)',async()=>{
    await dashboard.verifyEmployeeLeave();
});

test('TC_DASHBOARD_030: "No Data Display (if no employees are on leave)',async()=>{
    await dashboard.verifyEmployeeLeave();
});
