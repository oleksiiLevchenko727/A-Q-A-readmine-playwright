import { test as base } from '@playwright/test';
import { allure as baseAllure } from 'allure-playwright';

export const test = base.extend<{ allure: typeof baseAllure }>({
  allure: async ({}, use) => {
    await use(baseAllure);
  },
});