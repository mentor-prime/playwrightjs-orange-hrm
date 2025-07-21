import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminNationalityPage } from '../pages/AdminNationality.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';

let login;
let adminnationality;
let adminUserManagement;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    adminnationality = new AdminNationalityPage(page);
    adminUserManagement = new AdminUserManagementPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('Admin Nationality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminnationality.clickOnNationalities();
    await adminnationality.assertNationalitiesTable();


})
