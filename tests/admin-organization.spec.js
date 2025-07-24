import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';
import { AdminUserManagementPage } from '../pages/AdminUserManagement.js';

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

});

test('TC_ADMIN_ORGANZATION_018 - Input Validation - Numeric Fields', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.verifyOrganizationName();
    await adminOrganization.clickEditToggle();
    await adminOrganization.clickAndEnterPhoneNum('32512551658');
    await adminOrganization.clickAndEnterFaxNum('300016');
    await adminOrganization.clickSaveButton();
});

test('TC_ADMIN_ORGANZATION_019 - Search by Existing Location Name', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('Locations');
    await adminOrganization.EnterLocationName('new york');
    await adminOrganization.clickSearchButton();
    await adminOrganization.getRecordCount();
});

test('TC_ADMIN_ORGANZATION_020 - Search by Non-Existing Location Name', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('Locations');
    await adminOrganization.EnterLocationName('non existing');
    await adminOrganization.clickSearchButton();
    await adminOrganization.isNoRecordFoundVisible();
});

test('TC_ADMIN_ORGANZATION_021 - Search by City', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('Locations');
    await adminOrganization.EnterLocationCity('new york');
    await adminOrganization.clickSearchButton();
    await adminOrganization.getRecordCount();
});