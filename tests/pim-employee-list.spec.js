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

test('TC_PIM_EL_006: Filter by Job Title', async()=>{
    await pimEmployeeList.clickPIMTab();
    await pimEmployeeList.verifyPIM();
    //As Job is the 2nd dropdown index wise
    await pimEmployeeList.selectDropdown(2);
    await pimEmployeeList.selectDropdownOption('Software Engineer');
})