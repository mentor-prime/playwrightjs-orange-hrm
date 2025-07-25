import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminEducationPage } from '../pages/AdminEducation.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';


let login;
let adminEducation;
let adminUserManagement;
let adminOrganization; 

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    adminEducation = new AdminEducationPage(page);
    adminUserManagement = new AdminUserManagementPage(page);
    adminOrganization = new AdminOrganizationPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_ADMIN_QUALIFICATION_006: Delete Single Education Record', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Qualifications');
    await adminOrganization.selectDropDownItem('Education');
    await adminEducation.clickDeleteIcon(2);
    await adminEducation.confirmDelete();
})