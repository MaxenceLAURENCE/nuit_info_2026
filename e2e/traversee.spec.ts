import { expect, test } from '@playwright/test';

test('la traversée enchaîne les événements', async ({ page }) => {
  await page.clock.install();
  await page.goto('./#/traversee');
  await page.getByRole('button', { name: 'Démarrer la traversée' }).click();

  const message = page.locator('#bandeau p');
  await expect(message).toContainText('Remous');

  await page.clock.runFor(12000);
  await expect(page.locator('body')).toHaveClass('tunnel');

  await page.clock.runFor(12000);
  await expect(message).toContainText('British');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Channel Crossing');

  await page.clock.runFor(12000);
  await expect(message).toContainText('Retour côté français');

  await page.clock.runFor(12000);
  await page.getByRole('link', { name: 'Jouer au quiz' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pause en famille');
});
