import { Page, Locator, expect } from "@playwright/test";

class NavigationMenuPage  {
  readonly page: Page;
  readonly mainMenu: Locator;
  readonly overviewPage: Locator;
  readonly overviwePageAssert: Locator;
  readonly downloadPage: Locator;
  readonly downloadPageAssert: Locator;
  readonly activityPage: Locator;
  readonly activityPageAssert: Locator;
  readonly roadmapPage: Locator;
  readonly roadmapPageAssert: Locator;
  readonly issuesPage: Locator;
  readonly issuesPageAssert: Locator;
  readonly newsPage: Locator;
  readonly newsPageAssert: Locator;
  readonly wikiPage: Locator;
  readonly wikiPageAssert: Locator;
  readonly boardsPage: Locator;
  readonly boardsPageAssert: Locator;
  readonly repositoryPage: Locator;
  readonly repositoryPageAssert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.mainMenu = page.locator('#main-menu')
    this.overviewPage = page.locator('a[href="/projects/redmine"]');
    this.overviwePageAssert = page.locator('#content>h2')
    this.downloadPage = page.locator('a[href="/projects/redmine/wiki/Download"]');
    this.downloadPageAssert = page.locator('#content>div>h1')
    this.activityPage = page.locator('a[href="/projects/redmine/activity"]');
    this.activityPageAssert = page.locator('#content>h2')
    this.roadmapPage = page.locator('a[href="/projects/redmine/roadmap"]');
    this.roadmapPageAssert = page.locator('#content>h2');
    this.issuesPage = page.locator('a[href="/projects/redmine/issues"]');
    this.issuesPageAssert = page.locator('#content>h2')
    this.newsPage = page.locator('a[href="/projects/redmine/news"]');
    this.newsPageAssert = page.locator('#content>h2')
    this.wikiPage = page.locator('a[href="/projects/redmine/wiki"]');
    this.wikiPageAssert = page.locator('#content>div>h1');
    this.boardsPage = page.locator('a[href="/projects/redmine/boards"]');
    this.boardsPageAssert = page.locator('#content>h2');
    this.repositoryPage = page.locator('a[href="/projects/redmine/repository"]');
    this.repositoryPageAssert = page.locator('#content>h3');
  }

  async openingAllNavigationPages(allure: typeof import('allure-playwright').allure) {
    await allure.step('Shold check the appearance of the main menu', async () => {
      await expect(this.mainMenu).toBeVisible();
    });

    await allure.step('Should to open the Overview page', async () => {
      await this.overviewPage.click();
      await expect(this.overviwePageAssert).toBeVisible();
    });

    await allure.step('Should to open the Download page', async () => {
      await this.downloadPage.click();
      await expect(this.downloadPageAssert).toBeVisible();
    });

    await allure.step('Should to open the Activity page', async () => {
      await this.activityPage.click();
      await expect(this.activityPageAssert).toBeVisible();
    });

    await allure.step('Should to open the Roadmap page', async () => {
      await this.roadmapPage.click();
      await expect(this.roadmapPageAssert).toBeVisible();
    });

    await allure.step('Should to open the Issues page', async () => {
      await this.issuesPage.click();
      await expect(this.issuesPageAssert).toBeVisible();
    });

    await allure.step('Should to open the News page', async () => {
      await this.newsPage.click();
      await expect(this.newsPageAssert).toBeVisible();
    });

    await allure.step('Should to open a Wiki page', async () => {
      await this.wikiPage.click();
      await expect(this.wikiPageAssert).toBeVisible();
    });

    await allure.step('Should to open the Boards page', async () => {
      await this.boardsPage.click();
      await expect(this.boardsPageAssert).toBeVisible();
    });

    await allure.step('Should to open the Repository page', async () => {
      await this.repositoryPage.click();
      await expect(this.repositoryPageAssert).toBeVisible();
    });
  }
}
 


export{NavigationMenuPage}