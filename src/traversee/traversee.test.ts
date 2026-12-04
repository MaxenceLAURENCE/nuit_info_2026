import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { arreter, numeroEtape } from './evenements';
import { renderTraversee } from './traversee';

describe('renderTraversee', () => {
  beforeEach(() => localStorage.clear());
  afterEach(arreter);

  it('affiche le titre et lance la traversée', () => {
    const container = document.createElement('div');

    renderTraversee(container);
    expect(container.querySelector('h1')?.textContent).toBe('Le musée');
    expect(container.querySelector('.entree')).not.toBeNull();

    container.querySelector<HTMLButtonElement>('.depart')?.click();
    expect(numeroEtape()).toBe(1);
  });
});
