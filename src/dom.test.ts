import { describe, expect, it } from 'vitest';
import { renderTitle } from './dom';

describe('renderTitle', () => {
  it('remplace le contenu par un titre', () => {
    const container = document.createElement('div');
    container.innerHTML = '<p>ancien</p>';

    renderTitle(container, '<b>Titre</b>');

    expect(container.children).toHaveLength(1);
    expect(container.querySelector('h1')?.textContent).toBe('<b>Titre</b>');
  });
});
