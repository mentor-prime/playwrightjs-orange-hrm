import { LeavePage } from '../pages/Leave.js';
import { TimePage } from '../pages/Time.js';
import { RecruitmentPage } from '../pages/Recruitment.js';
import { MyInfoPage } from '../pages/MyInfo.js';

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

test('TC_DASHBOARD_019: Navigate to "Buzz" Card', async () => {
    await dashboard.navigateToBuzzPage();
});

test('TC_DASHBOARD_020: Navigate to "Assign Leave" Icon ', async () => {
    await dashboard.navigateToAssignLeave();
});

test('TC_DASHBOARD_021: Verify "Leave List" Icon', async () => {
    await dashboard.navigateToLeaveList();
});

test('TC_DASHBOARD_022: Verify "Timesheets" Icon', async () => {
    await dashboard.navigateToTimesheet();
});