import { expect, test } from '@playwright/test';

test('la navigation affiche chaque page', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Musée');

  const pages = [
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
