import { test, expect } from '@playwright/test';
import {faker} from "@faker-js/faker/locale/ar";
import * as dotenv from 'dotenv';

const randomUsername = faker.internet.username()
const randomPassword = faker.internet.password();
const threeLetterUsername = faker.string.alpha({length: 3});
const passwordLessThan6Char = faker.string.alpha({length: 6});

test('Authorization error pop up test', async ({ page }) => {
    await page.goto(process.env.APP_URL);
  await page.getByTestId('username-input').fill(randomUsername);
    await page.getByTestId('password-input').fill(randomPassword);
    await page.getByTestId('signIn-button').click();
    await expect(page.getByTestId('authorizationError-popup')).toBeVisible();

});

test('Error message appears whjen password with 6 characters is filled', async ({page}) => {
    await page.goto(process.env.APP_URL);
    await page.getByTestId('username-input').fill(randomUsername);
    await page.getByTestId('password-input').fill(passwordLessThan6Char);
    await expect(page.getByTestId('signIn-button')).toBeDisabled()
    await expect(page.getByText('The field must contain at least of characters: 8')).toBeVisible()

});
