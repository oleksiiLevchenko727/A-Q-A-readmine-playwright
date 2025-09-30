import { expect, Page } from '@playwright/test';
import { LoginPage } from '../../page-objects/loginForm.ts';
import { test } from '../../fixtures/allure';


let page: Page;

test.beforeEach(async ({ browser }) => {
const context = await browser.newContext();
page = await context.newPage();
const response = await page.goto('/');
  expect(response?.ok()).toBeTruthy();
});

test('[TC-001] Should sign in with valid credentials', async ({ allure }) => {
  allure.label('testCaseId', 'TC-001');
  allure.severity('blocker');
  allure.owner('Alex');
  allure.description('Successful login with valid credentials');

  const loginForm = new LoginPage(page);

  await allure.step('Fill valid credentials in login form', async () => {
    await loginForm.fillValidCredentialsInLoginForm(allure);
  });
});

test('[TC-002] Should not sign in with invalid credentials', async ({ allure }) => {
  allure.label('testCaseId', 'TC-002');
  allure.severity('critical');
  allure.owner('Alex');
  allure.description('Unsuccessful login with invalid credentials');

  const loginForm = new LoginPage(page);

  await allure.step('Try to log in with invalid data.', async () => {
    await loginForm.fillInvalidCredentialsInLoginForm(allure);
  });
});









