import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminNationalityPage } from '../pages/AdminNationality.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';

let login;
let adminnationality;
let adminUserManagement;
let adminEducation;
let adminOrganization;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    adminnationality = new AdminNationalityPage(page);
    adminUserManagement = new AdminUserManagementPage(page);
    adminEducation = new AdminNationalityPage(page);
    adminOrganization = new AdminOrganizationPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('Admin Nationality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminnationality.clickOnNationalities();
    await adminnationality.assertNationalitiesTable();
});

test('TC_ADMIN_NAT_002: Add a Valid Unique Nationality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminnationality.clickOnNationalities();
    await adminnationality.clickAddnationality();
    await adminnationality.AddNationalityName();
    await adminnationality.clickSave();
    await adminnationality.nationalityAddedSuccessfully();
    

});

test('TC_ADMIN_NAT_003: Attempt to Add a Duplicate Nationality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Nationalities');
    await adminnationality.clickAddnationality();
    await adminnationality.AddNationalityName();
    await adminnationality.verifyNationalityErrorMessage();
    await adminnationality.clickSave();

});

