import { test, expect } from '@playwright/test';

test.describe('Guide Detail Journey', () => {
  test('should navigate from Learn index to guide detail', async ({ page }) => {
    // 1. Go to Learn index
    await page.goto('/learn');
    await expect(page.getByRole('heading', { name: /Erişilebilirliği Öğren/i, level: 1 })).toBeVisible();

    // 2. Click on category
    const categoryLink = page.getByRole('link').filter({ hasText: /Temeller/i }).first();
    await expect(categoryLink).toBeVisible();
    await categoryLink.click();
    
    // 3. Click on guide
    const guideLink = page.getByRole('link').filter({ hasText: /Ekran Okuyucu Nedir/i }).first();
    await expect(guideLink).toBeVisible();
    await guideLink.click();

    // 3. Verify we are on the guide detail page
    await expect(page.getByRole('heading', { name: 'Başlıklar ve Landmarklar', level: 1 })).toBeVisible();
    await expect(page).toHaveURL(/.*basliklar-ve-landmarklar/);
  });
});
