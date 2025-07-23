import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/Dashboard.js';
import { Users } from '../test-data/logindata.js';

let dashboard;
let login;

test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    login = new LoginPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_DASHBOARD_001: Verify Dashboard Welcome Message', async () => {
    await dashboard.verifyWelcomeMessage();
});
test('TC_DASHBOARD_002: Verify Dashboard Title', async () => {
    await dashboard.verifyAndAssertTitle();
});
test("TC_DASHBOARD_023 : Navigate to Apply Leave Module", async () => {
    await dashboard.navigateToLeave();
    await expect(dashboard.leaveLink).toBeVisible();
    await expect(dashboard.leaveLink).toHaveText('Leave');
    await dashboard.navigateToApplyLeave();
    await expect(dashboard.applyLeave).toBeVisible();
    await expect(dashboard.applyLeave).toHaveText('Apply');

});
test("TC_DASHBOARD_024 : Navigate to My Leave Module", async () => {
    await dashboard.navigateToLeave();
    await expect(dashboard.leaveLink).toBeVisible();
    await expect(dashboard.leaveLink).toHaveText('Leave');
    await dashboard.navigateToMyLeave();
    await expect(dashboard.myLeave).toBeVisible();
    await expect(dashboard.myLeave).toHaveText('My Leave');
});
test("TC_DASHBOARD_025 : Navigate to My TimeSheet Module", async () => {

    await dashboard.navigateToTimeSheet();
    await dashboard.navigateToMyTimeSheet();

});
test.only("TC_DASHBOARD_026 : Navigate to Buzz Module ", async () => {
    await dashboard.navigateToBuzz();
    await dashboard.navigateToRecentPost();

})