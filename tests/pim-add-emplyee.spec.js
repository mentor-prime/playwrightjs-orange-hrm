import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';
import { PIMEmployeeListPage } from '../pages/PIMEmployeeList.js';
import { PIMAddEmplyeePage } from '../pages/PIMAddEmployee.js';
import { AdminConfigurationPage } from '../pages/AdminConfigurations.js';

let login;
let adminOrganization;
let pimEmployeeList;
let pimAddEmplyee;
let adminConfiguration;


test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    adminOrganization = new AdminOrganizationPage(page);
    adminConfiguration = new AdminConfigurationPage(page);
    pimEmployeeList = new PIMEmployeeListPage(page);
    pimAddEmplyee = new PIMAddEmplyeePage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_PIM_AE_001: Verify Navigation to "Add Employee" Tab', async () => {
    await pimEmployeeList.clickPIMTab();
    await adminOrganization.clickTopMenu('Add Employee');
    await pimAddEmplyee.verifyAddEmplyeePage();
});
test('TC_PIM_AE_002: Add Employee with Only Required Fields (First & Last Name)', async () => {
    await pimEmployeeList.clickPIMTab();
    await adminOrganization.clickTopMenu('Add Employee');
    await pimAddEmplyee.verifyAddEmplyeePage();
    await pimAddEmplyee.enterFirstName('John');
    await pimAddEmplyee.enterLastName('Doe');
    await pimAddEmplyee.enterMiddleName('A');
    await adminOrganization.clickSaveButton();
    await adminConfiguration.verifySuccessToast();
});

test('TC_PIM_AE_003: Add Employee with All Fields', async () => {
    await pimEmployeeList.clickPIMTab();
    await adminOrganization.clickTopMenu('Add Employee');
    await pimAddEmplyee.verifyAddEmplyeePage();
    await pimAddEmplyee.enterFirstName('John');
    await pimAddEmplyee.enterLastName('Doe');
    await pimAddEmplyee.enterMiddleName('A');
    await pimAddEmplyee.enterEmlpoyeeId('12323');
    await adminOrganization.clickSaveButton();
    await adminConfiguration.verifySuccessToast();
});