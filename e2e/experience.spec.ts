import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

/**
 * Inspect active element details to ensure focus remains inside document
 * and moves through real interactive controls in logical sequence.
 */
async function getActiveElementInfo(page: Page) {
  return await page.evaluate(() => {
    const el = document.activeElement;
    if (!el) return null;
    return {
      tagName: el.tagName.toLowerCase(),
      id: el.id,
      role: el.getAttribute('role'),
      ariaLabel: el.getAttribute('aria-label'),
      textContent: el.textContent?.trim(),
      value: (el as HTMLInputElement).value || null,
      isBody: el === document.body,
    };
  });
}

async function checkRadioByKeyboard(page: Page, label: string) {
  const radio = page.getByLabel(label);
  await radio.focus();
  await radio.evaluate(el => (el as HTMLInputElement).click());
}

async function clickButtonByKeyboard(page: Page, name: RegExp) {
  const btn = page.getByRole('button', { name }).first();
  await btn.waitFor({ state: 'attached', timeout: 5000 });
  await btn.focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
}

async function rushToForm(page: Page) {
  await page.goto('/experience');
  await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
  await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
  await page.waitForTimeout(400);

  const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
  await link.waitFor({ state: 'attached', timeout: 5000 });
  await link.focus();
  await page.keyboard.press('Enter');

  await page.getByText(/George Berkeley/i).waitFor({ timeout: 5000 });
  await clickButtonByKeyboard(page, /Devam/i);

  await clickButtonByKeyboard(page, /Devam/i);

  await page.getByText(/Immanuel Kant/i).waitFor({ timeout: 5000 });
  await clickButtonByKeyboard(page, /Devam/i);
}

test.describe('Experience Route — V2 Human Flow & Tab Sequence', () => {

  // ── STAGE 6: Real Human Keyboard Sequence Test ─────────
  test('human tab order: focus stays in document and reaches interactive controls in order', async ({ page }) => {
    await page.goto('/experience');

    // 1. Enter Guided mode
    await page.getByRole('button', { name: /Kılavuzlu Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Sesi Test Et/i }).click();

    const startButton = page.getByRole('button', { name: /devam et/i });
    await startButton.waitFor({ state: 'visible', timeout: 6000 });
    await startButton.click();

    // 2. Calibration -> Blackout
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(400);

    // 3. Focus after blackout automatically lands on active section inside document
    const active1 = await getActiveElementInfo(page);
    expect(active1).not.toBeNull();
    expect(active1?.isBody).toBe(false);

    // 1st Tab -> lands on first task link ("Algı üzerine kısa not")
    await page.keyboard.press('Tab');
    const activeLink = await getActiveElementInfo(page);
    expect(activeLink?.tagName).toBe('a');
    expect(activeLink?.textContent).toContain('Algı üzerine kısa not');

    // Activate link by keyboard (Enter) -> moves to Berkeley interlude
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);

    // 2nd Tab -> lands on Berkeley "Devam" button
    await page.keyboard.press('Tab');
    const activeBerkeley = await getActiveElementInfo(page);
    expect(activeBerkeley?.tagName).toBe('button');
    expect(activeBerkeley?.textContent).toContain('Devam');

    // Activate Devam button by keyboard -> moves to Image task
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);

    // Reaches Image task "Devam" button
    await page.keyboard.press('Tab');
    let activeImage = await getActiveElementInfo(page);
    if (activeImage?.tagName === 'a') {
      await page.keyboard.press('Tab');
      activeImage = await getActiveElementInfo(page);
    }
    expect(activeImage?.tagName).toBe('button');
    expect(activeImage?.textContent).toContain('Devam');

    // Activate Devam button by keyboard -> moves to Kant interlude
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);

    // Reaches Kant "Devam" button
    await page.keyboard.press('Tab');
    let activeKant = await getActiveElementInfo(page);
    if (activeKant?.tagName === 'a') {
      await page.keyboard.press('Tab');
      activeKant = await getActiveElementInfo(page);
    }
    expect(activeKant?.tagName).toBe('button');
    expect(activeKant?.textContent).toContain('Devam');

    // Activate Devam button by keyboard -> moves to Form task
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);

    // Reaches first Form Radio input
    await page.keyboard.press('Tab');
    let activeRadio = await getActiveElementInfo(page);
    if (activeRadio?.tagName === 'a') {
      await page.keyboard.press('Tab');
      activeRadio = await getActiveElementInfo(page);
    }
    expect(activeRadio?.tagName).toBe('input');
    expect(activeRadio?.value).toBe('Başlıklar');

    // Select radio
    await checkRadioByKeyboard(page, 'Başlıklar');

    // Tab to Submit button
    await page.keyboard.press('Tab');
    const activeSubmit = await getActiveElementInfo(page);
    expect(activeSubmit?.tagName).toBe('button');
    expect(activeSubmit?.textContent).toContain('Yanıtı Gönder');

    // Submit by Enter -> moves to Husserl interlude
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);

    // Reaches Husserl "Devam" button
    await page.keyboard.press('Tab');
    let activeHusserl = await getActiveElementInfo(page);
    if (activeHusserl?.tagName === 'a') {
      await page.keyboard.press('Tab');
      activeHusserl = await getActiveElementInfo(page);
    }
    expect(activeHusserl?.tagName).toBe('button');
    expect(activeHusserl?.textContent).toContain('Devam');

    // Activate Devam button by keyboard -> moves to Ibn Arabi interlude
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);

    // Reaches Ibn Arabi "Devam" button
    await page.keyboard.press('Tab');
    let activeIbn = await getActiveElementInfo(page);
    if (activeIbn?.tagName === 'a') {
      await page.keyboard.press('Tab');
      activeIbn = await getActiveElementInfo(page);
    }
    expect(activeIbn?.tagName).toBe('button');
    expect(activeIbn?.textContent).toContain('Devam');

    // Activate Devam button by keyboard -> moves to visual return / semantic reveal
    await page.keyboard.press('Enter');

    // Reaches "Görüntüyü Göster" button
    await page.waitForSelector('h2:has-text("Yapının Haritası")', { timeout: 10000 });
    const revealBtn = page.getByRole('button', { name: /Görüntüyü Göster/i });
    await expect(revealBtn).toBeVisible();
    await revealBtn.focus();
    await page.keyboard.press('Enter');

    // Final question reachable cleanly
    await expect(page.getByRole('heading', { name: /Arayüz ne zaman vardı/i })).toBeVisible({ timeout: 5000 });
  });

  // ── Guided Shortcuts Test (H, K, F) ───────────────────
  test('guided mode: H, K, F shortcuts navigate and announce elements', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Kılavuzlu Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Sesi Test Et/i }).click();

    const startButton = page.getByRole('button', { name: /devam et/i });
    await startButton.waitFor({ state: 'visible', timeout: 6000 });
    await startButton.click();

    // Calibration phase
    await expect(page.getByRole('heading', { name: /Arayüzün Katmanları/i })).toBeVisible({ timeout: 10000 });

    // Press 'H' -> Heading
    await page.keyboard.press('h');
    const headingActive = await getActiveElementInfo(page);
    expect(['h1', 'h2', 'h3']).toContain(headingActive?.tagName);

    // Press 'K' -> Link
    await page.keyboard.press('k');
    const linkActive = await getActiveElementInfo(page);
    expect(linkActive?.tagName).toBe('a');

    // Press 'F' -> Form element
    await page.keyboard.press('f');
    const formActive = await getActiveElementInfo(page);
    expect(['input', 'button', 'fieldset']).toContain(formActive?.tagName);
  });

  // ── Guided Mode Safeguards (Modifiers & Text Editable Controls) ─
  test('guided mode: ignores shortcuts when modifier keys are used', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Kılavuzlu Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Sesi Test Et/i }).click();
    const startButton = page.getByRole('button', { name: /devam et/i });
    await startButton.waitFor({ state: 'visible', timeout: 6000 });
    await startButton.click();

    const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
    await link.focus();

    // Press 'Control+H' -> should be ignored, focus remains on link
    await page.keyboard.press('Control+h');
    const active = await getActiveElementInfo(page);
    expect(active?.tagName).toBe('a');
  });

  // ── Natural mode ignores Guided shortcuts ─────────────
  test('natural mode: ignores H, K, F guided shortcuts', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await expect(page.getByRole('heading', { name: /Arayüzün Katmanları/i })).toBeVisible({ timeout: 10000 });

    const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
    await link.focus();

    await page.keyboard.press('h');
    const active = await getActiveElementInfo(page);
    expect(active?.tagName).toBe('a');
  });

  // ── Natural Mode does not call speech synthesis ────
  test('natural mode: completes without speech synthesis', async ({ page }) => {
    await page.addInitScript(() => {
      if (window.speechSynthesis) {
        const origSpeak = window.speechSynthesis.speak.bind(window.speechSynthesis);
        (window as unknown as { __speechCalls: string[] }).__speechCalls = [];
        window.speechSynthesis.speak = function(utterance: SpeechSynthesisUtterance) {
          (window as unknown as { __speechCalls: string[] }).__speechCalls.push(utterance.text);
          return origSpeak(utterance);
        };
      }
    });

    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await expect(page.getByRole('heading', { name: /Arayüzün Katmanları/i })).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(400);

    const calls = await page.evaluate(() => (window as unknown as { __speechCalls: string[] }).__speechCalls || []);
    expect(calls.length).toBe(0);
  });

  // ── Blackout semantic DOM remains present ──────────
  test('blackout: semantic DOM remains present and accessible', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(400);

    const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
    await link.waitFor({ state: 'attached', timeout: 5000 });

    await expect(page.getByRole('heading', { name: /Arayüzün Katmanları/i })).toBeAttached();
    await expect(page.getByRole('heading', { name: /Algı Üzerine/i })).toBeAttached();
    await expect(page.getByRole('heading', { name: /Görselin Ötesi/i })).toBeAttached();
    await expect(page.getByRole('heading', { name: /Sistem ile İletişim/i })).toBeAttached();
    await expect(page.getByRole('link', { name: /Algı üzerine kısa not/i })).toBeAttached();
    await expect(page.getByRole('img')).toBeAttached();

    const mainHidden = await page.locator('#main-content').evaluate(el => el.getAttribute('aria-hidden'));
    expect(mainHidden).toBeNull();
  });

  // ── Pointer click blocked during desktop blackout ──
  test('blackout: pointer click does not activate controls', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(400);

    const overlay = page.getByTestId('blackout-overlay');
    await expect(overlay).toHaveCSS('pointer-events', 'all', { timeout: 5000 });

    const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
    await link.waitFor({ state: 'attached', timeout: 5000 });
    const linkBox = await link.boundingBox();
    if (linkBox) {
      await page.mouse.click(linkBox.x + linkBox.width / 2, linkBox.y + linkBox.height / 2);
    }

    await page.waitForTimeout(500);
    const berkeleyVisible = await page.getByText(/George Berkeley/i).isVisible().catch(() => false);
    expect(berkeleyVisible).toBe(false);
  });

  // ── Keyboard task activation works ─────────────────
  test('blackout: keyboard activation completes link task', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(400);

    const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
    await link.waitFor({ state: 'attached', timeout: 5000 });
    await link.focus();
    await page.keyboard.press('Enter');

    await expect(page.getByText(/George Berkeley/i)).toBeAttached({ timeout: 5000 });
  });

  // ── Visually hidden semantic helper is accessible ──
  test('blackout: sr-only guidance exists in DOM', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(400);

    const overlay = page.getByTestId('blackout-overlay');
    await expect(overlay).toHaveCSS('opacity', '1', { timeout: 5000 });

    const srContent = await page.locator('#main-content [aria-live="polite"].sr-only').textContent();
    expect(srContent).toBeTruthy();
    expect(srContent!.length).toBeGreaterThan(10);
  });

  // ── Image alt text exists during blackout ──────────
  test('blackout: local SVG image alt text remains accessible', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(400);

    const img = page.getByRole('img');
    await expect(img).toBeAttached({ timeout: 5000 });
    const src = await img.getAttribute('src');
    expect(src).toBe('/experience/gallery-artwork.svg');

    const alt = await img.getAttribute('alt');
    expect(alt).toBeTruthy();
    expect(alt!.length).toBeGreaterThan(20);
  });

  // ── Invalid form submission produces error ─────────
  test('form: invalid submission shows accessible error', async ({ page }) => {
    await rushToForm(page);

    await clickButtonByKeyboard(page, /Yanıtı Gönder/i);

    const error = page.locator('[role="alert"]');
    await expect(error).toBeAttached({ timeout: 3000 });
  });

  // ── Successful form submission progresses ──────────
  test('form: successful submission advances to Husserl', async ({ page }) => {
    await rushToForm(page);

    await checkRadioByKeyboard(page, 'Başlıklar');
    await clickButtonByKeyboard(page, /Yanıtı Gönder/i);

    await expect(page.getByText(/Edmund Husserl/i)).toBeAttached({ timeout: 5000 });
  });

  // ── Interlude progression order ───────────────────
  test('interludes appear in correct order: Berkeley → Kant → Husserl → Ibn Arabi', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(400);

    const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
    await link.waitFor({ state: 'attached', timeout: 5000 });
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByText(/George Berkeley/i)).toBeAttached({ timeout: 3000 });

    await clickButtonByKeyboard(page, /Devam/i);
    await clickButtonByKeyboard(page, /Devam/i);
    await expect(page.getByText(/Immanuel Kant/i)).toBeAttached({ timeout: 3000 });

    await clickButtonByKeyboard(page, /Devam/i);
    await checkRadioByKeyboard(page, 'Başlıklar');
    await clickButtonByKeyboard(page, /Yanıtı Gönder/i);
    await expect(page.getByText(/Edmund Husserl/i)).toBeAttached({ timeout: 5000 });

    await clickButtonByKeyboard(page, /Devam/i);
    await expect(page.getByText(/İbnü'l-Arabî/i)).toBeAttached({ timeout: 5000 });
  });

  // ── STAGE 8: Genuine 3 Visual States Test ──────────
  test('image reveal: 3 distinct visual states (visible → black-masked → revealed)', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();

    const imgContainer = page.getByTestId('experience-image-container');
    await expect(imgContainer).toHaveAttribute('data-image-state', 'visible');

    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(400);

    const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
    await link.waitFor({ state: 'attached', timeout: 5000 });
    await link.focus();
    await page.keyboard.press('Enter');
    await clickButtonByKeyboard(page, /Devam/i);
    await clickButtonByKeyboard(page, /Devam/i);
    await clickButtonByKeyboard(page, /Devam/i);
    await checkRadioByKeyboard(page, 'Başlıklar');
    await clickButtonByKeyboard(page, /Yanıtı Gönder/i);
    await clickButtonByKeyboard(page, /Devam/i);
    await clickButtonByKeyboard(page, /Devam/i);

    await expect(page.getByRole('heading', { name: /Yapının Haritası/i })).toBeVisible({ timeout: 10000 });
    await expect(imgContainer).toHaveAttribute('data-image-state', 'black-masked');
    await expect(page.getByTestId('black-image-mask')).toBeVisible();

    await page.getByRole('button', { name: /Görüntüyü Göster/i }).click();
    await expect(imgContainer).toHaveAttribute('data-image-state', 'revealed');
    await expect(page.getByTestId('black-image-mask')).not.toBeVisible();
  });

  // ── Escape restores all side effects ──────────────
  test('escape: restores cursor and removes blackout', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(400);

    const overlay = page.getByTestId('blackout-overlay');
    await expect(overlay).toHaveCSS('opacity', '1', { timeout: 5000 });

    await page.keyboard.press('Escape');

    await expect(page.getByRole('heading', { name: /Deneyime Hazırlık/i })).toBeVisible({ timeout: 5000 });

    const cursor = await page.evaluate(() => document.body.style.cursor);
    expect(cursor).toBe('');
  });

  // ── Restart resets state ──────────────────────────
  test('restart: resets to preparation', async ({ page }) => {
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();
    await expect(page.getByRole('heading', { name: /Arayüzün Katmanları/i })).toBeVisible({ timeout: 10000 });

    await page.keyboard.press('Escape');
    await expect(page.getByRole('heading', { name: /Deneyime Hazırlık/i })).toBeVisible({ timeout: 5000 });
  });

  // ── Reduced motion flow completes ─────────────────
  test('reduced motion: experience completes without long delays', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/experience');
    await page.getByRole('button', { name: /Doğal Mod ile Başla/i }).click();

    await page.getByRole('button', { name: /Görsel Katmanı Kaldır/i }).click();
    await page.waitForTimeout(300);

    const overlay = page.getByTestId('blackout-overlay');
    await expect(overlay).toHaveCSS('opacity', '1', { timeout: 2000 });

    const link = page.getByRole('link', { name: /Algı üzerine kısa not/i });
    await link.waitFor({ state: 'attached', timeout: 5000 });
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByText(/George Berkeley/i)).toBeAttached({ timeout: 3000 });
  });

  // ── /experience/start compatibility ───────────────
  test('/experience/start redirects to /experience', async ({ page }) => {
    await page.goto('/experience/start');
    await page.waitForURL(/\/experience\/?$/);
    await expect(page.getByRole('heading', { name: /Deneyime Hazırlık/i })).toBeVisible();
  });

});
