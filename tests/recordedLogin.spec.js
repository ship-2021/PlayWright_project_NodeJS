import { test, expect } from '@playwright/test';

test.describe('Negative Login test',  () => {

 test('Blank Credentials', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/login');
     await page.getByRole('button', { name: ' Login' }).click();
     await expect(page.locator('#flash'))
         .toContainText('Your username is invalid!');
  });

  test('Wrong Credentials', async ({ page }) => {

      await page.goto('https://the-internet.herokuapp.com/login');
      await page.getByRole('textbox', { name: 'Username' }).click();
        await page.getByRole('textbox', { name: 'Username' }).fill('test');
        await page.getByRole('textbox', { name: 'Password' }).click();
        await page.getByRole('textbox', { name: 'Password' }).fill('test');
        await page.getByRole('button', { name: ' Login' }).click();
        await expect(page.locator('#flash'))
              .toContainText('Your username is invalid!');
    });
});