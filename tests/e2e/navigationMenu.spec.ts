import { expect, Page } from '@playwright/test';
import { test } from '../../fixtures/allure'; 
import { NavigationMenuPage } from '../../page-objects/navigationPage.ts';

let page: Page;

test.beforeEach(async ({ browser }) => {
  const context = await browser.newContext();
  page = await context.newPage();
  const response = await page.goto('/');
  expect(response?.ok()).toBeTruthy();
});

test('[TC-005] Should sign In with valid credentials', async ({ allure }) => {
  allure.label('testCaseId', 'TC-005');
  allure.severity('critical');
  allure.owner('Alex');
  allure.description('Should check all pages of the navigation menu.');

  await allure.step('Should check all navigation pages', async () => {
    const NavigationMenu = new NavigationMenuPage(page);
    await NavigationMenu.openingAllNavigationPages(allure);
  });
});