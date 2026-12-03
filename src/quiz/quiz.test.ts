import { describe, expect, it } from 'vitest';
import { renderQuiz } from './quiz';

describe('renderQuiz', () => {
  it('affiche le titre', () => {
    const container = document.createElement('div');

    renderQuiz(container);

    expect(container.querySelector('h1')?.textContent).toBe('Pause en famille');
  });
});
