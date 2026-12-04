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
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The museum');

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

test('les portes du musée s’ouvrent sur les couloirs, même hors connexion', async ({ page, context }) => {
  await page.goto('./#/traversee');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();

  const facade = page.getByRole('img', { name: /Façade du musée/ });
  await expect(facade).toHaveJSProperty('naturalWidth', 1408);
  const couloirs = page.getByRole('region', { name: 'Couloirs du musée' });
  await expect(couloirs).toBeHidden();

  await page.getByRole('button', { name: 'Entrer dans le musée' }).click();
  await expect(couloirs).toBeVisible();
  await expect(page.getByRole('dialog')).toBeHidden();

  await page.getByRole('button', { name: '2006 · Poussières de comète' }).click();
  await expect(page.getByRole('dialog')).toContainText('Stardust');
  await page.getByRole('button', { name: 'Fermer' }).click();

  // Glisser la souris fait tourner la tête, sans ouvrir de fiche.
  const cadre = (await couloirs.boundingBox()) as { x: number; y: number; width: number; height: number };
  const y = cadre.y + cadre.height / 2;
  await page.mouse.move(cadre.x + cadre.width * 0.8, y);
  await page.mouse.down();
  await page.mouse.move(cadre.x + cadre.width * 0.2, y, { steps: 8 });
  await page.mouse.up();
  await expect(page.locator('.monde')).toHaveAttribute('style', /--tour: 90deg/);
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.getByRole('button', { name: '2007 · L’ordinateur de poche' }).click();
  await expect(page.getByRole('dialog')).toContainText('iPhone');
  await page.getByRole('button', { name: 'Fermer' }).click();
  await couloirs.press('ArrowLeft');

  await couloirs.hover();
  await page.mouse.wheel(0, 20000);
  await expect(page.getByText('Fin du musée')).toBeVisible();
  await page.getByRole('button', { name: '2046 · Le musée ouvre' }).click();
  await expect(page.getByRole('dialog')).toContainText('2046');
});
