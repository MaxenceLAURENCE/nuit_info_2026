import { expect, test } from '@playwright/test';

test('la traversée enchaîne les événements', async ({ page }) => {
  await page.clock.install();
  await page.goto('./#/traversee');
  await page.getByRole('button', { name: 'Démarrer la traversée' }).click();

  const message = page.locator('#bandeau p');
  await expect(message).toContainText('Remous');

  await page.clock.runFor(12000);
  await expect(page.locator('body')).toHaveClass('tunnel');
  await expect(page.locator('.train')).toHaveAttribute('style', /left: 60%/);

  await page.clock.runFor(12000);
  await expect(message).toContainText('British');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Channel Crossing');

  await page.clock.runFor(12000);
  await expect(message).toContainText('Retour côté français');

  await page.clock.runFor(12000);
  await page.getByRole('link', { name: 'Jouer au quiz' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pause en famille');
});

test('le mode démo fait défiler les événements sans attendre', async ({ page }) => {
  await page.goto('./#/traversee');
  await page.getByRole('button', { name: 'Démarrer la traversée' }).click();

  await page.getByRole('button', { name: 'Événement suivant' }).click();
  await expect(page.locator('#bandeau p')).toContainText('2/5');
  await page.getByRole('button', { name: 'Événement suivant' }).click();
  await page.getByRole('button', { name: 'Next event' }).click();
  await page.getByRole('button', { name: 'Événement suivant' }).click();

  await expect(page.getByRole('link', { name: 'Jouer au quiz' })).toBeVisible();
});
