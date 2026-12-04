import { describe, expect, it } from 'vitest';
import { creerElement, renderTitle } from './dom';

describe('renderTitle', () => {
  it('remplace le contenu par un titre', () => {
    const container = document.createElement('div');
    container.innerHTML = '<p>ancien</p>';

    renderTitle(container, '<b>Titre</b>');

    expect(container.children).toHaveLength(1);
    expect(container.querySelector('h1')?.textContent).toBe('<b>Titre</b>');
  });
});

describe('creerElement', () => {
  it('crée un élément avec classes conditionnelles et texte', () => {
    const el = creerElement(document, 'span', ['base', { actif: true, cache: false }], 'Texte');

    expect(el.tagName).toBe('SPAN');
    expect(el.className).toBe('base actif');
    expect(el.textContent).toBe('Texte');
  });
});
