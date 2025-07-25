import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';

let login;
let adminUserManagement;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    adminUserManagement = new AdminUserManagementPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('Admin User Management - Search User', async ({ page }) => {
    await adminUserManagement.clickAdminTab();
    await adminUserManagement.verifyAdminUserManagementPage();
    await adminUserManagement.searchUser('Admin');
    await adminUserManagement.clickSearchButton();
    await adminUserManagement.verifySearchInput();
});

test('TC_ADMIN_USER_004: Search by Employee Name (Partial Match)', async () => {
    await adminUserManagement.clickAdminTab();
    await adminUserManagement.clickTopMenu('User Management');
    await adminUserManagement.selectDropDownItem('Users');
    await adminUserManagement.verifyAdminUserManagementPage();
    await adminUserManagement.searchUser('Admin');
    await adminUserManagement.clickSearchButton();
    await adminUserManagement.verifySearchInput();
});
