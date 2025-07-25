import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminEducationPage } from '../pages/AdminEducation.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';


let login;
let adminEducation;
let adminOrganization;
let adminUserManagement;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    adminEducation = new AdminEducationPage(page);
    adminOrganization = new AdminOrganizationPage(page);
    adminUserManagement = new AdminUserManagementPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_ADMIN_QUALIFICATION_005: "Add" Button Functionality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Qualifications');
    await adminOrganization.selectDropDownItem('Education');
    await adminEducation.clickAddBtn();
    await adminEducation.verifyAddEducationPage();
})
