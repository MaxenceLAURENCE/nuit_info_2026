import { beforeEach, describe, expect, it } from 'vitest';
import { renderAccueil } from './accueil';

describe('renderAccueil', () => {
  beforeEach(() => localStorage.clear());

  it('raconte le retour de 2046 et ouvre les quatre espaces', () => {
    const container = document.createElement('div');

    renderAccueil(container);

    expect(container.querySelector('h1')?.textContent).toBe('Musée des réussites de l’Humanité');
    expect(container.textContent).toContain('2046');
    const liens = [...container.querySelectorAll('a')].map((lien) => lien.getAttribute('href'));
    expect(liens).toEqual(['#/salles', '#/visite', '#/traversee', '#/quiz']);
  });

  it('s’affiche en anglais', () => {
    localStorage.setItem('musee.langue', 'en');
    const container = document.createElement('div');

    renderAccueil(container);

    expect(container.querySelector('h1')?.textContent).toBe('Museum of Human Achievements');
    expect(container.querySelector('h2')?.textContent).toBe('Themed rooms');
  });
});
