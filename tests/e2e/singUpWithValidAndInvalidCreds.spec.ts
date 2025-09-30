import { expect, Page } from '@playwright/test';
import { SignUpPage } from '../../page-objects/singUpForm.ts';
import { test } from '../../fixtures/allure';


let page: Page;

test.beforeEach(async ({ browser }) => {
const context = await browser.newContext();
page = await context.newPage();
const response = await page.goto('/');
  expect(response?.ok()).toBeTruthy();
});

test('[TC-003] Should sign up with valid credentials', async ({ allure }) => {
  allure.label('testCaseId', 'TC-003');
  allure.severity('blocker');
  allure.owner('Alex');
  allure.description('Should create a new user with valid data');

  const signUpForm = new SignUpPage(page);

  await allure.step('Should create with valid data', async () => {
    await signUpForm.fillValidCredentialsInSignUpForm(allure);
  });

  await allure.step('Should check registration was successful.', async () => {
    expect(await signUpForm.statusMessageIsVisible()).toBeTruthy();
  });
});

test('[TC-004] Should not sign up with invalid credentials', async ({ allure }) => {
  allure.label('testCaseId', 'TC-004');
  allure.severity('critical');
  allure.owner('Alex');
  allure.description('Should check registration errors when entering invalid data');

  const signUpForm = new SignUpPage(page);

  await allure.step('Should try to sign up with invalid data.', async () => {
    await signUpForm.fillInvalidCredentialsInSignUpForm(allure);
  });

  await allure.step('Should check that registration failed', async () => {
    expect(await signUpForm.statusMessageIsVisible()).toBeFalsy();
  });
});








