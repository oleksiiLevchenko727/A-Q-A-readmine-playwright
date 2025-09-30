import { Page, Locator, expect } from "@playwright/test";
import {creds} from '../fixtures/credentials';


class SignUpPage  {
  readonly page: Page;
  readonly signUpLink: Locator;
  readonly registrationIsDislplayed: Locator;
  readonly passwordInput: Locator;
  readonly userInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly hideEmailCheckbox: Locator;
  readonly interfaceLanguage: Locator;
  readonly organizationInput: Locator;
  readonly locationInput: Locator;
  readonly ircNickInput: Locator;
  readonly submitButton: Locator;
  readonly statusMessage: Locator;
  readonly errorMessage: Locator;
  

  constructor(page: Page) {
    this.page = page;
    this.signUpLink = page.locator('a[href="/account/register"]');
    this.registrationIsDislplayed = page.locator('#content>h2')
    this.userInput = page.locator('#user_login');
    this.passwordInput = page.locator('#user_password');
    this.confirmPasswordInput = page.locator('#user_password_confirmation');
    this.firstNameInput = page.locator('#user_firstname');
    this.lastNameInput = page.locator('#user_lastname')
    this.emailInput = page.locator('#user_mail')
    this.hideEmailCheckbox = page.locator('#pref_hide_mail')
    this.interfaceLanguage = page.locator('#user_language')
    this.organizationInput = page.locator('#user_custom_field_values_5')
    this.locationInput = page.locator('#user_custom_field_values_6')
    this.ircNickInput = page.locator('#user_custom_field_values_3')
    this.submitButton = page.locator('[type="submit"]')
    this.statusMessage = page.locator('#flash_notice')
    this.errorMessage = page.locator('#errorExplanation')
  }

  async fillValidCredentialsInSignUpForm(allure: typeof import('allure-playwright').allure) {
    await allure.step('Open the registration form', async () => {
      await this.signUpLink.click();
      await expect(this.registrationIsDislplayed).toBeVisible();
    });

    await allure.step('Fill in the fields with valid data', async () => {
      await this.userInput.fill(creds.randomUsername);
      await this.passwordInput.fill(creds.randomPassword);
      await this.confirmPasswordInput.fill(creds.randomPassword);
      await this.firstNameInput.fill(creds.randomFirstName);
      await this.lastNameInput.fill(creds.randomLastName);
      await this.emailInput.fill(creds.randomEmail);
      await this.hideEmailCheckbox.click();
      await this.interfaceLanguage.selectOption('English');
      await this.organizationInput.fill(creds.randomCompanyName);
      await this.locationInput.fill(creds.randomLocation);
      await this.ircNickInput.fill(creds.randomIrsNickName);
    });

    await allure.step('Submit the registration form', async () => {
      await this.submitButton.click();
      await expect(this.statusMessage).toBeVisible();
      await expect(this.statusMessage).toContainText(creds.randomEmail);
    });
  }

  async fillInvalidCredentialsInSignUpForm(allure: typeof import('allure-playwright').allure) {
    await allure.step('Open the registration form', async () => {
      await this.signUpLink.click();
      await expect(this.registrationIsDislplayed).toBeVisible();
    });

    await allure.step('Filling in fields with invalid data', async () => {
      await this.userInput.fill(creds.invalidUsername);
      await this.passwordInput.fill(creds.invalidPassword);
      await this.confirmPasswordInput.fill(creds.invalidPassword);
      await this.firstNameInput.fill(creds.invalidFirstName);
      await this.lastNameInput.fill(creds.invalidLastName);
      await this.emailInput.fill(creds.invalidEmail);
      await this.hideEmailCheckbox.click();
      await this.interfaceLanguage.selectOption('English');
      await this.organizationInput.fill(creds.randomCompanyName);
      await this.locationInput.fill(creds.randomLocation);
      await this.ircNickInput.fill(creds.randomIrsNickName);
    });

    await allure.step('Submit the registration form', async () => {
      await this.submitButton.click();
      await expect(this.errorMessage).toBeVisible();
      await expect(this.errorMessage).toContainText(`Email is invalid 
    Login is invalid
    Password is too short (minimum is 8 characters)`);
    });
  }

  async statusMessageIsVisible() {
    return this.statusMessage.isVisible();
  }
}
export {SignUpPage}