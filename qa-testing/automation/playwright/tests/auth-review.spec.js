import { test, expect } from '@playwright/test';

const email = `qa.pw.${Date.now()}@example.test`;
const password = 'QaPassw0rd!';

test('registers, signs in, creates, edits, deletes a review, and signs out', async ({ page }) => {
  await page.goto('/register');
  await page.getByLabel('Full name').fill('Playwright QA Reader');
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Create account' }).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.locator('.book-card').first().click();
  await expect(page.getByRole('heading', { name: 'Share your review' })).toBeVisible();
  await page.getByRole('button', { name: '5 stars' }).click();
  await page.getByLabel('Your review').fill('Playwright synthetic review.');
  await page.getByRole('button', { name: 'Publish review' }).click();
  await expect(page.getByText('Playwright synthetic review.')).toBeVisible();
  await page.getByRole('button', { name: 'Edit' }).click();
  await page.getByLabel('Your review').fill('Updated Playwright synthetic review.');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Updated Playwright synthetic review.')).toBeVisible();
  page.once('dialog', d => d.accept());
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.getByText('Updated Playwright synthetic review.')).not.toBeVisible();
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
});
