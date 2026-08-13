import { test, expect } from '@playwright/test';

test.describe('library smoke and discovery', () => {
  test('loads books and opens a book detail page', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Explore the shelf' })).toBeVisible();
    const card = page.locator('.book-card').first();
    await expect(card).toBeVisible();
    await card.click();
    await expect(page.getByRole('link', { name: /back to library/i })).toBeVisible();
  });

  test('filters the displayed shelf by a no-match search', async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Search title or author...').fill('zzzz-no-match-qa');
    await expect(page.getByText('No matching books')).toBeVisible();
  });
});
