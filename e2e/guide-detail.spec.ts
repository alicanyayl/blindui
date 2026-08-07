import { test, expect } from '@playwright/test';

test.describe('Guide Detail Journey', () => {
  test('should navigate from Learn index to guide detail', async ({ page }) => {
    // 1. Go to Learn index
    await page.goto('/learn');
    await expect(page.getByRole('heading', { name: /Erişilebilirliği Öğren/i, level: 1 })).toBeVisible();

    // 2. Click on guide link from main content
    const guideLink = page.getByRole('link').filter({ hasText: 'Ekran Okuyucu Nedir' }).first();
    await expect(guideLink).toBeVisible();
    await guideLink.click();

    // 3. Verify we are on the guide detail page
    await expect(page.getByRole('heading', { name: 'Ekran Okuyucu Nedir?', level: 1 })).toBeVisible();
    await expect(page).toHaveURL(/.*ekran-okuyucu-nedir/);
  });
});
