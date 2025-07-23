import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/Dashboard.js';
import { LeavePage } from '../pages/Leave.js';
import { TimePage } from '../pages/Time.js';
import { RecruitmentPage } from '../pages/Recruitment.js';
import { MyInfoPage } from '../pages/MyInfo.js';

let dashboard;
let login;
let leave;
let time;
let recruitment;
let myInfo;

test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    login = new LoginPage(page);
    leave = new LeavePage(page);
    time = new TimePage(page);
    recruitment = new RecruitmentPage(page);
    myInfo = new MyInfoPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_DASHBOARD_001: Verify Dashboard Welcome Message', async () => {
    await dashboard.verifyWelcomeMessage();
});

test('TC_DASHBOARD_011: Navigation to "Leave" Page', async () =>{
    await leave.clickleaveTab();
    await leave.verifyleavePage();
});

test('TC_DASHBOARD_012: Navigation to "Time" Page', async () =>{
    await time.clickTimeTab();
    await time.verifyTimePage();
});

test('TC_DASHBOARD_013: Navigation to "Recruitment" Page', async () =>{
    await recruitment.clickRecruitmentTab();
    await recruitment.verifyRecruitmentPage();
});

test('TC_DASHBOARD_014: Navigation to "My Info" Page', async () =>{
    await myInfo.clickMyInfoTab();
    await myInfo.verifyMyInfoPage();
});





