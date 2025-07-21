import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminEducationPage } from '../pages/AdminEducation.js';


let login;
let admineducation;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    admineducation = new AdminEducationPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});