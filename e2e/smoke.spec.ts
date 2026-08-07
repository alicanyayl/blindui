import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Homepage', () => {
  test('should not have any automatically detectable accessibility issues', async ({
    page,
  }) => {
    await page.goto('/')

    const accessibilityScanResults = await new AxeBuilder({ page })
      .exclude('[data-axe-ignore="true"]')
      .analyze()

    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('has expected title', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/BlindUI/)
  })
})
