import { beforeEach, describe, expect, it } from 'vitest';
import { renderTraversee } from './traversee';

describe('renderTraversee', () => {
  beforeEach(() => localStorage.clear());

  it('fait du musée toute la page, avec un titre pour les lecteurs d’écran', () => {
    const container = document.createElement('div');

    renderTraversee(container);

    const titre = container.querySelector('h1');
    expect(titre?.textContent).toBe('Le musée');
    expect(titre?.classList.contains('invisible')).toBe(true);
    expect(container.children).toHaveLength(2);
    expect(container.querySelector('.entree')).not.toBeNull();
  });
});
