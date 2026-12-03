import { beforeEach, describe, expect, it } from 'vitest';
import { routes, startApp } from './app';

const html = `
  <a class="skip-link" href="#app"></a>
  <button id="langue" data-fr="English" data-en="Français"></button>
  <p id="connexion"></p>
  <div id="bandeau"></div>
  <main id="app" tabindex="-1"></main>`;

describe('startApp', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = html;
  });

  it('affiche l’accueil dans #app', () => {
    startApp(window);

    expect(document.querySelector('h1')?.textContent).toContain('Musée');
  });

  it('bascule de langue avec le bouton', () => {
    startApp(window);
    const button = document.querySelector('button') as HTMLButtonElement;

    button.click();
    expect(document.querySelector('h1')?.textContent).toContain('Museum');
    expect(button.textContent).toBe('Français');
    expect(document.title).toBe('Museum of Human Achievements');

    button.click();
    expect(document.querySelector('h1')?.textContent).toContain('Musée');
    expect(button.textContent).toBe('English');
  });

  it('mène au contenu sans changer de page', () => {
    window.location.hash = '';
    startApp(window);

    document.querySelector('a')?.click();

    expect(document.activeElement?.id).toBe('app');
    expect(window.location.hash).toBe('');
  });

  it('échoue si un élément manque', () => {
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
