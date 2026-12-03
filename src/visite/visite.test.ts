import { describe, expect, it } from 'vitest';
import { renderVisite } from './visite';

describe('renderVisite', () => {
  it('affiche le titre', () => {
    const container = document.createElement('div');

    renderVisite(container);

    expect(container.querySelector('h1')?.textContent).toBe('Visite guidée');
  });
});
