import { expect, test } from '@playwright/test';

test('la navigation affiche chaque page', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Musée');

  const pages = [
    ['Frise', 'La frise 2006–2046'],
    ['Salles', 'Salles thématiques'],
    ['Visite guidée', 'Visite guidée'],
    ['Traversée', 'Traversée sous la Manche'],
    ['Quiz', 'Pause en famille'],
  ] as const;

  for (const [link, title] of pages) {
    await page.getByRole('navigation').getByRole('link', { name: link }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
  }
});

test('l’accueil ouvre les espaces du musée', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('main').getByRole('link', { name: 'Pause en famille' }).click();

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pause en famille');
});

test('la molette fait avancer puis reculer la frise', async ({ page }) => {
  await page.goto('./#/frise');
  const frise = page.getByRole('region', { name: 'Frise chronologique' });
  const position = () => frise.evaluate((element) => element.scrollLeft);
  await frise.hover();

  await page.mouse.wheel(0, 600);
  await expect.poll(position).toBeGreaterThan(0);

  await page.mouse.wheel(0, -600);
  await expect.poll(position).toBe(0);
});
