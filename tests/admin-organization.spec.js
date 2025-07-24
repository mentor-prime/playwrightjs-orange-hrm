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

test('TC_ADMIN_ORGANZATION_002: Number of Employees Display', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    const employeeCount = await adminOrganization.getEmployeeCount();
    console.log(`Number of Employees: ${employeeCount}`);

    expect(employeeCount).toBeGreaterThan(0);

});

test('TC_ADMIN_ORGANZATION_003: Registration Number Display', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    await adminOrganization.verifyRegistrationNumberIsDisplayed();
});

test('TC_ADMIN_ORGANZATION_004: Tax ID Display', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    const TaxID = await adminOrganization.verifyTaxIdValue();
    console.log(`TaxID: ${TaxID}`);
});

test('TC_ADMIN_ORGANZATION_005: Address Information Display', async () => {
    await adminUserManagement.clickAdminTab();
    await adminOrganization.clickTopMenu('Organization');
    await adminOrganization.selectDropDownItem('General Information');
    const phoneNo = await adminOrganization.verifyContactFields();
    await adminOrganization.verifyContactFields();
    console.log(`phone: ${phoneNo}`);
    //console.log(`fax: ${faxNo}`);
});

