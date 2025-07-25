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

test('TC_ADMIN_QUALIFICATION_001: Verify "Add" Button Functionality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Qualifications');
    await adminOrganization.selectDropDownItem('Skills');
    await adminEducation.clickAddButton();
});

test('TC_ADMIN_QUALIFICATION_005: "Add" Button Functionality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Qualifications');
    await adminOrganization.selectDropDownItem('Education');
    await adminEducation.clickAddBtn();
    await adminEducation.verifyAddEducationPage();
})

test('TC_ADMIN_QUALIFICATION_004: "Records Found" Count Accuracy', async()=>{
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Qualifications');
    await adminOrganization.selectDropDownItem('Skills');
    await admineducation.verifyRecordsCount();
});
