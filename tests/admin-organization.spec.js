import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';
import { time } from 'console';

let login;
let adminOrganization;
let adminUserManagement;


test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    adminOrganization = new AdminOrganizationPage(page);
    adminUserManagement = new AdminUserManagementPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('Admin Organization - Select Organization Item', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.verifyOrganizationName();

})

test('TC_ADMIN_ORGANZATION_006: Verify Visibility of Address Information Fields', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.verifyFieldVisibilityByLabel("Address Street 1");
    await adminOrganization.verifyFieldVisibilityByLabel("Address Street 2");
    await adminOrganization.verifyFieldVisibilityByLabel("City");
    await adminOrganization.verifyFieldVisibilityByLabel("State/Province");
    await adminOrganization.verifyFieldVisibilityByLabel("Zip/Postal Code");
    await adminOrganization.verifyFieldVisibilityByLabel("Country");
});

test('TC_ADMIN_ORGANZATION_007: Verify Visibility of Notes Fields', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.verifyFieldVisibilityByLabel("Notes");
});

test('TC_ADMIN_ORGANZATION_008: Verify "Edit" Toggle Button Functionality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.clickEditToggle();
    await adminOrganization.clickSaveButton();
});

test('TC_ADMIN_ORGANZATION_009: Verify Save Button Functionality', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.clickEditToggle();
    await adminOrganization.editFieldByLabel("Organization Name", "Acme Corp. Inc");
    await adminOrganization.clickSaveButton();
});