import { expect, test } from '@playwright/test';

test('le lien d’évitement reste sur la page en cours', async ({ page }) => {
  await page.goto('./#/frise');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');

  await expect(page.getByRole('main')).toBeFocused();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('La frise 2006–2046');
});

test('sur mobile, tout le menu est visible', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('./');

  for (const link of await page.getByRole('navigation').getByRole('link').all()) {
    await expect(link).toBeInViewport({ ratio: 1 });
  }
  // Les événements de la traversée ne prennent aucune place à l’écran.
  expect((await page.locator('#bandeau').boundingBox())?.height ?? 0).toBeLessThanOrEqual(1);
});
