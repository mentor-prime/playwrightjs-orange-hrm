import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { PIMEmployeeListPage } from '../pages/PIMEmployeeList.js';

let login;

let pimEmployeeList;


test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    pimEmployeeList = new PIMEmployeeListPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_PIM_EL_001:  Verify Navigation to PIM Module - Employee List', async () => {
    await pimEmployeeList.clickPIMTab();
    await pimEmployeeList.verifyPIM();
});

test('TC_PIM_EL_003: Search for an Employee by Valid Employee Name (Partial)', async () => {
    await pimEmployeeList.clickPIMTab();
    await pimEmployeeList.verifyPIM();
    await pimEmployeeList.searchEmployeeByPartialName('TES');
});