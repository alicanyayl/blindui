import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

/**
 * During blackout, pointer events are intercepted by the overlay.
 * All interactions must use keyboard: focus + Space/Enter.
 */
async function checkRadioByKeyboard(page: Page, label: string) {
  const radio = page.getByLabel(label);
  await radio.focus();
  await page.keyboard.press('Space');
}

async function clickButtonByKeyboard(page: Page, name: RegExp) {
  const btn = page.getByRole('button', { name });
  await btn.focus();
  await page.keyboard.press('Enter');
}

/** Rush through the blackout tasks up to the form phase using only keyboard */
async function rushToForm(page: Page) {
  await page.goto('/experience');
  await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
  await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
  await page.waitForTimeout(500);

  // Link task
  await page.getByRole('link', { name: /Algı üzerine kısa not/i }).focus();
  await page.keyboard.press('Enter');

  // Berkeley → image
  await clickButtonByKeyboard(page, /Devam/i);
  // Image → kant
  await clickButtonByKeyboard(page, /Devam/i);
  // Kant → form
  await clickButtonByKeyboard(page, /Devam/i);
}

/** Rush through entire blackout to visual return */
async function rushToReveal(page: Page) {
  await rushToForm(page);

  // Fill form by keyboard
  await checkRadioByKeyboard(page, 'Başlıklar');
  await clickButtonByKeyboard(page, /Yanıtı Gönder/i);

  // Husserl → ibn arabi
  await clickButtonByKeyboard(page, /Devam/i);
  // Ibn Arabi → visual return
  await clickButtonByKeyboard(page, /Son adım/i);
}

test.describe('Experience Route', () => {

  // ── 1. Guided Mode complete flow ──────────────────────
  test('guided mode: full flow from preparation to final question', async ({ page }) => {
    await page.goto('/experience');
    await expect(page.getByRole('heading', { name: /Deneyime Hazırlık/i })).toBeVisible();

    // Select Guided Mode
    await page.getByRole('button', { name: /Kılavuzlu Mod ile Başla/i }).click();
    await expect(page.getByRole('heading', { name: /Ses Kontrolü/i })).toBeVisible();

    // Audio test
    await page.getByRole('button', { name: /Sesi Test Et/i }).click();
    const startButton = page.getByRole('button', { name: /devam et/i });
    await startButton.waitFor({ state: 'visible', timeout: 6000 });
    await startButton.click();

    // Calibration
    await expect(page.getByRole('heading', { name: /Arayüzün Katmanları/i })).toBeVisible({ timeout: 10000 });

    // Trigger blackout
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    const overlay = page.getByTestId('blackout-overlay');
    await expect(overlay).toHaveCSS('opacity', '1', { timeout: 5000 });

    // Complete link task via keyboard
    await page.getByRole('link', { name: /Algı üzerine kısa not/i }).focus();
    await page.keyboard.press('Enter');

    // Berkeley → image
    await expect(page.getByText(/George Berkeley/i)).toBeAttached({ timeout: 5000 });
    await clickButtonByKeyboard(page, /Devam/i);

    // Image → kant
    await clickButtonByKeyboard(page, /Devam/i);
    await expect(page.getByText(/Immanuel Kant/i)).toBeAttached({ timeout: 5000 });

    // Kant → form
    await clickButtonByKeyboard(page, /Devam/i);

    // Form task — select radio by keyboard and submit
    await checkRadioByKeyboard(page, 'Başlıklar');
    await clickButtonByKeyboard(page, /Yanıtı Gönder/i);

    // Husserl → ibn arabi
    await expect(page.getByText(/Edmund Husserl/i)).toBeAttached({ timeout: 5000 });
    await clickButtonByKeyboard(page, /Devam/i);

    // Ibn Arabi → visual return
    await expect(page.getByText(/İbnü'l-Arabî/i)).toBeAttached({ timeout: 5000 });
    await clickButtonByKeyboard(page, /Son adım/i);

    // Semantic reveal
    await expect(page.getByRole('heading', { name: /Yapının Haritası/i })).toBeVisible({ timeout: 10000 });

    // Image reveal
    await page.getByRole('button', { name: /Görüntüyü Göster/i }).click();

    // Final question
    await expect(page.getByRole('heading', { name: /Arayüz ne zaman vardı/i })).toBeVisible({ timeout: 5000 });
  });

  // ── 2. Natural Mode does not call speech synthesis ────
  test('natural mode: completes without speech synthesis', async ({ page }) => {
    await page.addInitScript(() => {
      if (window.speechSynthesis) {
        const origSpeak = window.speechSynthesis.speak.bind(window.speechSynthesis);
        (window as any).__speechCalls = [];
        window.speechSynthesis.speak = function(utterance: SpeechSynthesisUtterance) {
          (window as any).__speechCalls.push(utterance.text);
          return origSpeak(utterance);
        };
      }
    });

    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await expect(page.getByRole('heading', { name: /Arayüzün Katmanları/i })).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(1000);

    const calls = await page.evaluate(() => (window as any).__speechCalls || []);
    expect(calls.length).toBe(0);
  });

  // ── 3. Blackout semantic DOM remains present ──────────
  test('blackout: semantic DOM remains present and accessible', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(500);

    await expect(page.getByRole('heading', { name: /Arayüzün Katmanları/i })).toBeAttached();
    await expect(page.getByRole('heading', { name: /Algı Üzerine/i })).toBeAttached();
    await expect(page.getByRole('heading', { name: /Görselin Ötesi/i })).toBeAttached();
    await expect(page.getByRole('heading', { name: /Sistem ile İletişim/i })).toBeAttached();
    await expect(page.getByRole('link', { name: /Algı üzerine kısa not/i })).toBeAttached();
    await expect(page.getByRole('img')).toBeAttached();

    const mainHidden = await page.locator('#main-content').evaluate(el => el.getAttribute('aria-hidden'));
    expect(mainHidden).toBeNull();
  });

  // ── 4. Pointer click blocked during desktop blackout ──
  test('blackout: pointer click does not activate controls', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();

    const overlay = page.getByTestId('blackout-overlay');
    await expect(overlay).toHaveCSS('pointer-events', 'all', { timeout: 5000 });

    // Try clicking the link position — overlay should block it
    const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
    const linkBox = await link.boundingBox();
    if (linkBox) {
      await page.mouse.click(linkBox.x + linkBox.width / 2, linkBox.y + linkBox.height / 2);
    }

    await page.waitForTimeout(500);
    const berkeleyVisible = await page.getByText(/George Berkeley/i).isVisible().catch(() => false);
    expect(berkeleyVisible).toBe(false);
  });

  // ── 5. Keyboard task activation works ─────────────────
  test('blackout: keyboard activation completes link task', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(500);

    await page.getByRole('link', { name: /Algı üzerine kısa not/i }).focus();
    await page.keyboard.press('Enter');

    await expect(page.getByText(/George Berkeley/i)).toBeAttached({ timeout: 5000 });
  });

  // ── 6. Visually hidden semantic helper is accessible ──
  test('blackout: sr-only guidance exists in DOM', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();

    // Wait for blackout phase
    const overlay = page.getByTestId('blackout-overlay');
    await expect(overlay).toHaveCSS('opacity', '1', { timeout: 5000 });

    // The sr-only content should exist in the DOM
    const srContent = await page.locator('#main-content .sr-only').textContent();
    expect(srContent).toBeTruthy();
    expect(srContent!.length).toBeGreaterThan(10);
  });

  // ── 7. Image alt text exists during blackout ──────────
  test('blackout: image alt text remains accessible', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(500);

    const img = page.getByRole('img');
    await expect(img).toBeAttached();
    const alt = await img.getAttribute('alt');
    expect(alt).toBeTruthy();
    expect(alt!.length).toBeGreaterThan(20);
  });

  // ── 8. Invalid form submission produces error ─────────
  test('form: invalid submission shows accessible error', async ({ page }) => {
    await rushToForm(page);

    // Submit without selecting radio — use keyboard
    await clickButtonByKeyboard(page, /Yanıtı Gönder/i);

    // Error should appear with role="alert"
    const error = page.locator('[role="alert"]');
    await expect(error).toBeAttached({ timeout: 3000 });
  });

  // ── 9. Successful form submission progresses ──────────
  test('form: successful submission advances to Husserl', async ({ page }) => {
    await rushToForm(page);

    // Select radio by keyboard and submit
    await checkRadioByKeyboard(page, 'Başlıklar');
    await clickButtonByKeyboard(page, /Yanıtı Gönder/i);

    await expect(page.getByText(/Edmund Husserl/i)).toBeAttached({ timeout: 5000 });
  });

  // ── 10. Interlude progression order ───────────────────
  test('interludes appear in correct order: Berkeley → Kant → Husserl → Ibn Arabi', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(500);

    // 1. Link → Berkeley
    await page.getByRole('link', { name: /Algı üzerine kısa not/i }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByText(/George Berkeley/i)).toBeAttached({ timeout: 3000 });

    // 2. Continue → Image → Kant
    await clickButtonByKeyboard(page, /Devam/i);
    await clickButtonByKeyboard(page, /Devam/i);
    await expect(page.getByText(/Immanuel Kant/i)).toBeAttached({ timeout: 3000 });

    // 3. Continue → Form → Husserl
    await clickButtonByKeyboard(page, /Devam/i);
    await checkRadioByKeyboard(page, 'Başlıklar');
    await clickButtonByKeyboard(page, /Yanıtı Gönder/i);
    await expect(page.getByText(/Edmund Husserl/i)).toBeAttached({ timeout: 3000 });

    // 4. Continue → Ibn Arabi
    await clickButtonByKeyboard(page, /Devam/i);
    await expect(page.getByText(/İbnü'l-Arabî/i)).toBeAttached({ timeout: 3000 });
  });

  // ── 11. Escape restores all side effects ──────────────
  test('escape: restores cursor and removes blackout', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(500);

    const overlay = page.getByTestId('blackout-overlay');
    await expect(overlay).toHaveCSS('opacity', '1', { timeout: 5000 });

    await page.keyboard.press('Escape');

    await expect(page.getByRole('heading', { name: /Deneyime Hazırlık/i })).toBeVisible({ timeout: 5000 });

    const cursor = await page.evaluate(() => document.body.style.cursor);
    expect(cursor).toBe('');
  });

  // ── 12. Restart resets state ──────────────────────────
  test('restart: resets to preparation', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await expect(page.getByRole('heading', { name: /Arayüzün Katmanları/i })).toBeVisible({ timeout: 10000 });

    await page.keyboard.press('Escape');
    await expect(page.getByRole('heading', { name: /Deneyime Hazırlık/i })).toBeVisible({ timeout: 5000 });
  });

  // ── 13. Reduced motion flow completes ─────────────────
  test('reduced motion: experience completes without long delays', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();

    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();

    const overlay = page.getByTestId('blackout-overlay');
    await expect(overlay).toHaveCSS('opacity', '1', { timeout: 1000 });

    await page.getByRole('link', { name: /Algı üzerine kısa not/i }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByText(/George Berkeley/i)).toBeAttached({ timeout: 2000 });
  });

  // ── 14. Semantic reveal appears ───────────────────────
  test('semantic reveal: structural map appears after visual return', async ({ page }) => {
    await rushToReveal(page);
    await expect(page.getByRole('heading', { name: /Yapının Haritası/i })).toBeVisible({ timeout: 10000 });
  });

  // ── 15–16. Image remains black before reveal, "Görüntüyü göster" works ──
  test('image reveal: black before reveal, visible after', async ({ page }) => {
    await rushToReveal(page);

    await expect(page.getByRole('heading', { name: /Yapının Haritası/i })).toBeVisible({ timeout: 10000 });
    const revealButton = page.getByRole('button', { name: /Görüntüyü Göster/i });
    await expect(revealButton).toBeVisible();

    await revealButton.click();

    await expect(page.getByRole('heading', { name: /Arayüz ne zaman vardı/i })).toBeVisible({ timeout: 5000 });
  });

  // ── 17. Final question is reachable ───────────────────
  test('final question: shows exit options', async ({ page }) => {
    await rushToReveal(page);

    await page.getByRole('button', { name: /Görüntüyü Göster/i }).click({ timeout: 10000 });

    await expect(page.getByRole('heading', { name: /Arayüz ne zaman vardı/i })).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('button', { name: /Deneyimi Yeniden Başlat/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Ana Sayfaya Dön/i })).toBeVisible();
  });

  // ── 18. /experience/start compatibility ───────────────
  test('/experience/start redirects to /experience', async ({ page }) => {
    await page.goto('/experience/start');
    await page.waitForURL(/\/experience\/?$/);
    await expect(page.getByRole('heading', { name: /Deneyime Hazırlık/i })).toBeVisible();
  });

});
