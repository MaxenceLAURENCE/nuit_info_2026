import { expect, test } from '@playwright/test';

test('la traversée se ressent en marchant dans le musée', async ({ page }) => {
  await page.goto('./#/traversee');
  // Le titre reste lu par les lecteurs d’écran, sans prendre de place à l’écran.
  await expect(page.getByRole('heading', { level: 1 })).toHaveClass('invisible');
  await page.getByRole('button', { name: 'Entrer dans le musée' }).click();

  const couloirs = page.getByRole('region', { name: 'Couloirs du musée' });
  const message = page.locator('#bandeau p');
  await expect(couloirs).toBeVisible();
  await expect(message).toBeEmpty();

  await couloirs.hover();
  for (let pas = 0; pas < 6; pas += 1) {
    await page.mouse.wheel(0, 400);
  }
  // L’événement est annoncé clairement, sans émoji.
  await expect(message).toBeVisible();
  await expect(message).not.toHaveText(/\p{Extended_Pictographic}/u);

  await page.getByRole('button', { name: /^(Ressortir|Step outside)$/ }).click();
  await expect(message).toBeEmpty();
  await expect(page.locator('body')).not.toHaveClass(/tunnel|remous/);
});

test('dans le tunnel, tout le site passe d’un coup en thème sombre', async ({ page }) => {
  // Le hasard tombe sur le deuxième événement : le passage dans le tunnel.
  await page.addInitScript(() => {
    Math.random = () => 0.3;
  });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('./#/traversee');
  await page.getByRole('button', { name: 'Entrer dans le musée' }).click();
  const couloirs = page.getByRole('region', { name: 'Couloirs du musée' });
  await expect(couloirs).toBeVisible();
  const fond = (): Promise<string> => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(await fond()).toBe('rgb(243, 236, 223)');

  await couloirs.hover();
  for (let pas = 0; pas < 6; pas += 1) {
    await page.mouse.wheel(0, 400);
  }
  await expect(page.locator('#bandeau p')).toContainText('tunnel');
  expect(await fond()).toBe('rgb(21, 17, 12)');
});

test('à la pause en famille, une question du quiz s’ouvre dans la visite', async ({ page, context }) => {
  // Le hasard choisit toujours le dernier possible : la pause en famille vient en premier.
  await page.addInitScript(() => {
    Math.random = () => 0.99;
  });
  await page.goto('./#/traversee');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  await page.getByRole('button', { name: 'Entrer dans le musée' }).click();
  const couloirs = page.getByRole('region', { name: 'Couloirs du musée' });
  await expect(couloirs).toBeVisible();

  await couloirs.hover();
  for (let pas = 0; pas < 6; pas += 1) {
    await page.mouse.wheel(0, 400);
  }
  const pause = page.getByRole('dialog', { name: 'Pause en famille' });
  await expect(pause).toBeVisible();
  await expect(pause.getByRole('heading')).toHaveText('En 2046, comment se déplace-t-on le plus souvent en ville ?');

  await pause.getByRole('button', { name: 'À vélo et en tramway' }).click();
  await expect(pause.getByRole('status')).toContainText('Bravo');
  await pause.getByRole('button', { name: 'Reprendre la visite' }).click();
  await expect(pause).toBeHidden();
  await expect(page.locator('#bandeau p')).toBeEmpty();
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
  await expect(page.locator('.fiche')).toBeHidden();

  await page.getByRole('button', { name: '2006 · Poussières de comète' }).click();
  await expect(page.locator('.fiche')).toContainText('Stardust');
  await page.getByRole('button', { name: 'Fermer' }).click();

  // Glisser la souris fait tourner la tête, sans ouvrir de fiche.
  const cadre = (await couloirs.boundingBox()) as { x: number; y: number; width: number; height: number };
  const y = cadre.y + cadre.height / 2;
  await page.mouse.move(cadre.x + cadre.width * 0.8, y);
  await page.mouse.down();
  await page.mouse.move(cadre.x + cadre.width * 0.2, y, { steps: 8 });
  await page.mouse.up();
  await expect(page.locator('.monde')).toHaveAttribute('style', /--tour: 90deg/);
  await expect(page.locator('.fiche')).toBeHidden();
  await page.getByRole('button', { name: '2007 · L’ordinateur de poche' }).click();
  await expect(page.locator('.fiche')).toContainText('iPhone');
  await page.getByRole('button', { name: 'Fermer' }).click();
  await couloirs.press('ArrowLeft');

  await couloirs.hover();
  await page.mouse.wheel(0, 20000);
  // Un événement de la traversée a pu passer le musée en anglais.
  await expect(page.getByText(/^(Fin du musée|End of the museum)$/)).toBeVisible();
  // Une pause en famille a pu s’ouvrir en chemin : on y répond.
  const pause = page.locator('.pause');
  if (await pause.isVisible()) {
    await pause.locator('.quiz-choix button').first().click();
    await pause.locator('.reprendre').click();
  }
  await page.getByRole('button', { name: /^2046 · / }).click();
  await expect(page.locator('.fiche')).toContainText('2046');
});
