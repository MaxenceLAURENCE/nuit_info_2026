import { expect, test } from '@playwright/test';

test('le musée reste utilisable hors connexion', async ({ page, context }) => {
  await page.goto('./');
  await page.evaluate(() => navigator.serviceWorker.ready);

  await context.setOffline(true);
  await page.reload();

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Musée');
  await expect(page.getByRole('status')).toContainText('hors connexion');
  await page.getByRole('navigation').getByRole('link', { name: 'Frise' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('La frise 2006–2046');
});

test('la langue choisie est conservée', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'English' }).click();
  await page.reload();

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Museum of Human Achievements');
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Timeline' })).toBeVisible();
});
