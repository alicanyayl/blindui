import { test, expect } from '@playwright/test';

test.describe('Experience Route', () => {
  test('should allow mode selection, audio testing, and entering blackout', async ({ page }) => {
    await page.goto('/experience');

    // 1. We should be on preparation screen
    await expect(page.getByRole('heading', { name: /Deneyime Hazırlık/i })).toBeVisible();

    // 2. Select Guided Mode
    await page.getByRole('button', { name: /Kılavuzlu Mod ile Başla/i }).click();

    // 3. Audio Test
    await expect(page.getByRole('heading', { name: /Ses Kontrolü/i })).toBeVisible();
    await page.getByRole('button', { name: /Sesi Test Et/i }).click();

    // 4. Start Experience
    const startButton = page.getByRole('button', { name: /Duyuyorum, devam et/i });
    // Wait for the button to appear after 2s mock test
    await startButton.waitFor({ state: 'visible', timeout: 5000 });
    await startButton.click();

    // Wait for calibration heading explicitly
    await expect(page.getByRole('heading', { name: /Arayüzün Katmanları/i })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: /Görsel Katmanı Kaldır/i })).toBeVisible();

    // 6. Enter blackout
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();

    // 7. Verify the blackout layer exists and the semantic structure is still there
    // The link should still exist in the DOM
    const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
    await expect(link).toBeAttached({ timeout: 10000 });

  });

  test('should validate form and complete tasks', async ({ page }) => {
    await page.goto('/experience');

    // Select Natural mode for fast-tracking past audio
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();

    // Enter blackout
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();

    // In blackout, complete link task
    const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
    await link.focus();
    await page.keyboard.press('Enter');

    // Image task
    const img = page.getByRole('img');
    await img.focus();

    // Form submission
    const submitButton = page.getByRole('button', { name: /Yanıtı Gönder/i });
    
    // Try to submit without selection - native validation prevents it, or we handle it. 
    // In our code we rely on HTML5 `required` attribute. Playwright can check form validity:
    const isValid = await submitButton.evaluate((btn: HTMLButtonElement) => {
      const form = btn.closest('form');
      return form ? form.checkValidity() : false;
    });
    expect(isValid).toBe(false);

    // Select an option
    await page.getByLabel('Başlıklar').check();
    await submitButton.click();

    // Now Husserl interlude should be visible (semantically)
    await expect(page.getByRole('heading', { name: /Edmund Husserl/i })).toBeAttached();
  });
});
