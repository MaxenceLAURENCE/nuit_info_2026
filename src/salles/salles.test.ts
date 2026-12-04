import { describe, expect, it } from 'vitest';
import { renderSalles } from './salles';

describe('renderSalles', () => {
  it('affiche le titre', () => {
    const container = document.createElement('div');

    renderSalles(container);

    expect(container.querySelector('h1')?.textContent).toBe('Salles thématiques');
  });
});
