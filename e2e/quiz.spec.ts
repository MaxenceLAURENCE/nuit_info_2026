import { expect, test } from '@playwright/test';

test('une famille joue au quiz hors connexion jusqu’au score', async ({ page, context }) => {
  await page.goto('./#/quiz');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();

  for (let numero = 1; numero <= 8; numero += 1) {
    await expect(page.getByText(`Question ${numero}/8`)).toBeVisible();
    await page.locator('.quiz-choix button').first().click();
    await page.locator('.quiz-suite').click();
  }

  await expect(page.getByRole('heading', { level: 2 })).toContainText('Votre score');
});
