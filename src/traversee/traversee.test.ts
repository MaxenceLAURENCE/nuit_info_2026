import { describe, expect, it } from 'vitest';
import { renderTraversee } from './traversee';

describe('renderTraversee', () => {
  it('affiche le titre', () => {
    const container = document.createElement('div');

    renderTraversee(container);

    expect(container.querySelector('h1')?.textContent).toBe('Traversée sous la Manche');
  });
});
