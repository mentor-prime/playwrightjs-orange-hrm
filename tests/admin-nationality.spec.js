import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminNationalityPage } from '../pages/AdminNationality.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';

let login;
let adminNationality;
let adminUserManagement;
let adminEducation;
let adminOrganization;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    adminNationality = new AdminNationalityPage(page);
    adminUserManagement = new AdminUserManagementPage(page);
    adminEducation = new AdminNationalityPage(page);
    adminOrganization = new AdminOrganizationPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('Admin Nationality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminNationality.clickOnNationalities();
    await adminNationality.assertNationalitiesTable();
});

test('TC_ADMIN_NAT_002: Add a Valid Unique Nationality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminNationality.clickOnNationalities();
    await adminNationality.clickAddnationality();
    await adminNationality.AddNationalityName();
    await adminNationality.clickSave();
    await adminNationality.nationalityAddedSuccessfully();
    

});

test('TC_ADMIN_NAT_003: Attempt to Add a Duplicate Nationality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Nationalities');
    await adminNationality.clickAddnationality();
    await adminNationality.AddNationalityName();
    await adminNationality.verifyNationalityErrorMessage();
    await adminNationality.clickSave();

});

test('TC_ADMIN_NAT_004: Attempt to Add a Empty Nationality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Nationalities');
    await adminNationality.clickAddnationality();
    await adminNationality.AddNationalityName("");
    await adminNationality.clickSave();
    await adminNationality.verifyRequiredFieldErrorMessage();
});
