import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminJob } from '../pages/AdminJob.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';
 
let login;
let adminJob;
let adminOrganization;
let adminUserManagement;
 
test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    adminJob = new AdminJob(page);
    adminOrganization = new AdminOrganizationPage(page);
    adminUserManagement = new AdminUserManagementPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test.only("TC_ADMIN_JOB_007 - Edit Existing Pay Grade", async()=>{
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Job');
    await adminOrganization.selectDropDownItem('Pay Grades');
    await adminJob.clickEditIcon(1);
    await adminJob.verifyPageTitle('Edit Pay Grade');
});