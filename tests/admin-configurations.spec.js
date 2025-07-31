import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';
import { AdminConfigurationPage } from '../pages/AdminConfigurations.js';

let login;
let adminOrganization;
let adminUserManagement;
let adminconfiguration;


test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    adminOrganization = new AdminOrganizationPage(page);
    adminUserManagement = new AdminUserManagementPage(page);
    adminconfiguration = new AdminConfigurationPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_ADMIN_CB_001: Admin Organization - Select Organization Item', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Configuration');
    await adminOrganization.selectDropDownItem('Email Configuration');
    await adminconfiguration.verifySectionHeading('Email Configuration');
});