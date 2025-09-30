import { Page, Locator, expect } from "@playwright/test";
import type { allure } from 'allure-playwright';

type AllureAPI = typeof allure;

import {creds} from '../fixtures/credentials';
class LoginPage  {
  readonly page: Page;
  readonly loginLink: Locator;
  readonly passwordInput: Locator;
  readonly loginInput: Locator;
  readonly loginButton: Locator;
  readonly userDisplay: Locator;
  readonly errorCredsMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = page.locator('a[href="/login"]');
    this.loginInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-submit');
    this.userDisplay = page.locator('#loggedas [class="user active"]');
    this.errorCredsMessage = page.locator('#flash_error')
  }

  async fillValidCredentialsInLoginForm(allure: AllureAPI) {
    await allure.step('Go to the login page', async () => {
      await this.loginLink.click();
    });

    await allure.step('Enter a valid login and password', async () => {
      await this.loginInput.fill(creds.username);
      await this.passwordInput.fill(creds.password);
    });

    await allure.step('Submitting the form and checking authorization', async () => {
      await this.loginButton.click();
      await expect(this.userDisplay).toHaveText(creds.username);
    });
  }

  async fillInvalidCredentialsInLoginForm(allure: AllureAPI) {
    await allure.step('Go to the login page', async () => {
      await this.loginLink.click();
    });

    await allure.step('Entering a valid login and an invalid password', async () => {
      await this.loginInput.fill(creds.username);
      await this.passwordInput.fill(creds.invalidPassword);
    });

    await allure.step('Submitting the form and checking the error message', async () => {
      await this.loginButton.click();
      await expect(this.errorCredsMessage).toHaveText('Invalid user or password');
    });
  }
}

export {LoginPage}