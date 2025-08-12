import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { PerformancePage } from '../pages/Performance.js';

let login;
let performance;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    performance = new PerformancePage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_PERFORMANCE_001: Verify Page Title and Header Elements', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
})

test('TC_PERFORMANCE_002: Verify Main Content Area Tabs and Sub-tabs', async () => {
    await performance.clickperformanceTab();
    await performance.verifyPerformancePage();
    await performance.verifyMainContentAreaTabs();
    await performance.verifySubTabs();
});