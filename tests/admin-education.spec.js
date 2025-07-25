import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminEducationPage } from '../pages/AdminEducation.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';

let login;
let admineducation;
let adminOrganization;
let adminUserManagement;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    admineducation = new AdminEducationPage(page);
    adminOrganization = new AdminOrganizationPage(page);
    adminUserManagement = new AdminUserManagementPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_ADMIN_QUALIFICATION_004: "Records Found" Count Accuracy', async()=>{
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Qualifications');
    await adminOrganization.selectDropDownItem('Skills');
    await admineducation.verifyRecordsCount();
});