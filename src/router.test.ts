import { beforeEach, describe, expect, it, vi } from 'vitest';
import { resolveRoute, startRouter, type Routes } from './router';

const routes: Routes = {
  '/': (c) => (c.textContent = 'accueil'),
  '/salles': (c) => (c.textContent = 'salles'),
};

describe('resolveRoute', () => {
  it('reconnaît une route existante', () => {
    expect(resolveRoute('#/salles', routes)).toBe('/salles');
  });

  it.each(['', '#/inconnue', '#toString'])('revient à l’accueil pour "%s"', (hash) => {
    expect(resolveRoute(hash, routes)).toBe('/');
  });
});

describe('startRouter', () => {
  beforeEach(() => {
    window.location.hash = '';
    document.body.innerHTML = '<nav><a href="#/">A</a><a href="#/salles">S</a></nav><main></main>';
  });

  it('affiche la page et marque le lien actif, puis suit le hash', async () => {
    const main = document.querySelector('main') as HTMLElement;
    const [home, rooms] = document.querySelectorAll('a');

    startRouter(window, main, routes);
    expect(main.textContent).toBe('accueil');
    expect(home?.getAttribute('aria-current')).toBe('page');

    window.location.hash = '#/salles';
    await vi.waitFor(() => expect(main.textContent).toBe('salles'));
    expect(rooms?.getAttribute('aria-current')).toBe('page');
    expect(home?.hasAttribute('aria-current')).toBe(false);
  });
});
