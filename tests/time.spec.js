import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { TimePage } from '../pages/Time.js';
import { AdminOrganizationPage } from '../pages/AdminOrganization.js';

let login;
let time;
let adminOrganization;

test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    time = new TimePage(page);
    adminOrganization = new AdminOrganizationPage(page);
    await login.navigate();
    await login.verifySuccessfulllogin();
});

test('TC_TIME_001: Verify Navigation to Timesheets Module', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
});

test('TC_TIME_002: Search for Employee Timesheets (Admin/Supervisor View)', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.searchEmployee('manda');
    await time.clickViewButton();
});

test('TC_TIME_003: View Timesheets Pending Action', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Timesheets");
    await time.selectDropDownItem("My Timesheets");
    await time.clickEditButton();
    await time.projectInputField("I");// type the first letter and then go to fucntion to select the option
    await time.clickActivityDropDown();
    await time.selectOption("HR Audit");
    await adminOrganization.clickSaveButton();
});

test('TC_TIME_016: Perform Punch Out - Valid Time and Note', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Attendance");
    await time.selectDropDownItem("Punch In/Out");
    await time.selectDate();
    await time.punchIn('Check in'); 
    await time.punchOut('Check out');
});

test('TC_TIME_017: Perform Punch Out - Invalid Time (Before Punch In)', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Attendance");
    await time.selectDropDownItem("Punch In/Out");
    await time.selectDate();
    await time.punchIn('Check in'); 
    await time.punchOut('Check out');
    await time.verifyErrorMessage('Overlapping Records Found');
});

test('TC_TIME_018: Verify Navigation to Time Reports - Employee Report', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Reports");
    await time.selectDropDownItem("Employee Report");
    await time.assertEmployeeReportPage();
});

test('TC_TIME_019: Generate Employee Report with Employee Name and Date Range', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Reports");
    await time.selectDropDownItem("Employee Report");
    await time.assertEmployeeReportPage();
    await time.addEmployeeName('John Doe');
    await time.clickViewReportButton();
});

test('TC_TIME_007: Verify Timesheet Status and Actions History', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Timesheets");
    await time.selectDropDownItem("My Timesheets");
    await time.verifyStatus(); 
});

test('TC_TIME_008: Verify Navigation to Attendance Module', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Attendance");
    await time.selectDropDownItem("Employee Records");
    await time. verifyPageTitle("Employee Attendance Records"); 
});

test('TC_TIME_009: Search Employee Attendance Records (Admin/Supervisor View)', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Attendance");
    await time.selectDropDownItem("Employee Records");
    await time.verifyPageTitle("Employee Attendance Records"); 
    await time.enterEmployeeName("Rahul Das");
    await time.clickViewButton();
    await time.verifyRecordsCount();
    await time.clickOnViewReports();
});

test('TC_TIME_004: Navigate to "My Timesheets"', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.myTimesheetNavigation();
});

test('TC_TIME_031: Delete a Single Customer', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Project Info ");
    await time.selectDropDownItem('Customers');
    await time.clickDeleteIcon(1);
});

test('TC_TIME_032: Verify Multi-Selection and Multi-Delete', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Project Info ");
    await time.selectDropDownItem('Customers');
    console.log('Multiple Customer Cannot be deleted as there it is not allowed');
});

test('TC_TIME_033: Sort Customers by Name (Ascending/Descending)', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Project Info ");
    await time.selectDropDownItem('Customers');
    await time.clickNameDropDown();
    await time.clickNameDropDown('Ascending')
});

test('TC_TIME_034: Verify Navigation to Projects List', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Project Info ");
    await time.selectDropDownItem('Projects');
});

test('TC_TIME_035: Add New Project with Valid Details', async () => {
    await time.clickTimeTab();
    await time.verifyTimePage();
    await time.clickTopMenu("Project Info ");
    await time.selectDropDownItem('Projects');
    await time.clickAddButton();
    await time.addProjectinProjects('John',"Project1",'This is my project','123');
});