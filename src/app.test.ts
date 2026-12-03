import { describe, expect, it } from 'vitest';
import { routes, startApp } from './app';

describe('startApp', () => {
  it('affiche l’accueil dans #app', () => {
    document.body.innerHTML = '<main id="app"></main>';

    startApp(window);

    expect(document.querySelector('h1')?.textContent).toContain('Musée');
  });

  it('échoue sans #app', () => {
    document.body.innerHTML = '';

    expect(() => startApp(window)).toThrow('#app');
  });

  it('a un titre sur chaque page', () => {
    for (const page of Object.values(routes)) {
      const container = document.createElement('div');
      page(container);
      expect(container.querySelector('h1')).not.toBeNull();
    }
  });
});
