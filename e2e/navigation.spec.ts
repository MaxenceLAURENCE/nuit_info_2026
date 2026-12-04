import { expect, test } from '@playwright/test';

test('la navigation affiche chaque page', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Musée');

  const pages = [
    ['Frise', 'La frise 2006–2046'],
    ['Le musée', 'Le musée'],
  ] as const;

  for (const [link, title] of pages) {
    await page.getByRole('navigation').getByRole('link', { name: link }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
  }
});

test('le logo ramène à l’accueil', async ({ page }) => {
  await page.goto('./#/frise');
  await page.getByRole('link', { name: 'Retour à l’accueil' }).click();

  await expect(page).toHaveURL(/#\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Musée des réussites de l’Humanité');
});

test('l’accueil ouvre les espaces du musée', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('main').getByRole('link', { name: 'Le musée' }).click();

  await expect(page.getByRole('button', { name: 'Entrer dans le musée' })).toBeVisible();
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

test('le pied de page présente l’équipe et ses liens', async ({ page }) => {
  await page.goto('./');
  const equipe = page.getByRole('contentinfo').getByRole('list', { name: 'Équipe' });

  await expect(equipe).toContainText('Maxence Laurence');
  await expect(equipe).toContainText('Enzo Ciuffa');
  await expect(equipe.getByRole('link', { name: 'Enzo Ciuffa — GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/Fr0st16',
  );
  await expect(equipe.getByRole('link')).toHaveCount(4);
});
