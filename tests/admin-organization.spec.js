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
})

test('TC_ADMIN_ORGANZATION_010 : Number of Employees Visible in Organization', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.clickEditToggle();
    await adminOrganization.clickSaveButton();
    await adminOrganization.verifyNoOfEmployee();
});

test('TC_ADMIN_ORGANZATION_011 : Update Registration Number ', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.clickEditToggle();
    await adminOrganization.fillRegistrationNumber('123456789');
    await adminOrganization.clickSaveButton();
    await adminOrganization.verifySuccessToast();
});

test('TC_ADMIN_ORGANZATION_012 : Update Tax ID ', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.clickEditToggle();
    await adminOrganization.editFieldByLabel('Tax ID', '987654321');
    await adminOrganization.clickSaveButton();
    await adminOrganization.verifySuccessToast();
});

test.only('TC_ADMIN_ORGANZATION_013 : Update Contact Information', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.clickEditToggle();
    await adminOrganization.editFieldByLabel('Tax ID', '987654321');
    await adminOrganization.editFieldByLabel('Phone', '987654321');
    await adminOrganization.editFieldByLabel('Fax', '987654321');
    await adminOrganization.editFieldByLabel('Email', 'sa98@gmail.com');
    await adminOrganization.clickSaveButton();
    await adminOrganization.verifySuccessToast();
});

test('TC_ADMIN_ORGANZATION_014: Update Address Information ', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.verifyOrganizationName();
    await adminOrganization.verifyUpdatingAddressInformation();
});

test('TC_ADMIN_ORGANZATION_015: Update Note Information ', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.verifyOrganizationName();
    await adminOrganization.verifyUpdatingNoteField();  
});

test('TC_ADMIN_ORGANZATION_016: Input Validation - Required Fields ', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.verifyOrganizationName();
    await adminOrganization.enableEditMode();
    await adminOrganization.fillBasicOrgDetails(' ',' ',' ',' ');
    await adminOrganization.fillAddressDetails(' ',' ',' ',' ',' ');
    await adminOrganization.selectCountry('Benin');
    await adminOrganization.clickSaveButton();
    await adminOrganization.verifyErrorMessage();
});

test('TC_ADMIN_ORGANZATION_017: Input Validation - Invalid Format ', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.verifyOrganizationName();
    await adminOrganization.enableEditMode();
    await adminOrganization.fillBasicOrgDetails(' ',' ',' ',' 11#gmial');
    await adminOrganization.fillAddressDetails(' ',' ',' ',' ',' ');
    await adminOrganization.selectCountry('Benin');
    await adminOrganization.clickSaveButton();
    await adminOrganization.verifyErrorMessage();
});