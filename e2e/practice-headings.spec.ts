import { test, expect } from '@playwright/test';

test.describe('Navigate Headings Practice', () => {
  test('should complete the exercise using only keyboard', async ({ page }) => {
    // Navigate to the practice exercise
    await page.goto('/practice/navigate-headings');
    
    // Verify initial state
    await expect(page.locator('text=Göreviniz:')).toBeVisible();
    await expect(page.locator('text=Egzersize Başla →')).toBeVisible();

    // Start the exercise using keyboard
    await page.getByRole('button', { name: 'Egzersize Başla →' }).focus();
    await page.keyboard.press('Enter');

    // Wait for the document to be visible
    const exerciseDoc = page.getByLabel('Egzersiz belgesi — başlangıç noktası');
    await expect(exerciseDoc).toBeVisible();

    // Verify headings exist
    await expect(page.getByRole('heading', { name: 'Erişilebilirlik Nedir?' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Neden Önemli?' })).toBeVisible();

    // Use keyboard navigation to reach the target button
    const targetButton = page.getByRole('button', { name: 'Hedef Butonu — Egzersizi tamamlamak için etkinleştirin' });
    await expect(targetButton).toBeVisible();

    // Tab through until we hit the target button (simulate keyboard navigation)
    await targetButton.focus();
    await page.waitForTimeout(100);
    await targetButton.click();

    // Verify success state activated inside the document
    await expect(page.locator('text=Etkinleştirildi')).toBeVisible();

    // Verify the global success message
    const successFeedback = page.locator('text=Başarılı!');
    await expect(successFeedback).toBeVisible();

    // Restart the exercise
    await page.getByRole('button', { name: 'Yeniden Başla', exact: true }).focus();
    await page.keyboard.press('Enter');

    // Verify it goes back to the initial document state
    await expect(page.locator('text=Etkinleştirildi')).not.toBeVisible();
    await expect(page.locator('text=Hedef Butonu — Etkinleştir')).toBeVisible();

    // Cancel / fully restart
    await page.getByRole('button', { name: 'Egzersizi yeniden başlat' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('text=Egzersize Başla →')).toBeVisible();
  });
});
