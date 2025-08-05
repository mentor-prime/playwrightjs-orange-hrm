import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';
import { PIMEmployeeListPage } from '../pages/PIMEmployeeList.js';
import { PIMAddEmplyeePage } from '../pages/PIMAddEmployee.js';

let login;
let adminOrganization;
let pimEmployeeList;
let pimAddEmplyee;


test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    adminOrganization = new AdminOrganizationPage(page);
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
