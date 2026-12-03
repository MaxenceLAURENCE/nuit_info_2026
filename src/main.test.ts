import { describe, expect, it } from 'vitest';

describe('main', () => {
  it('démarre l’application', async () => {
    document.body.innerHTML = '<main id="app"></main>';

    await import('./main');

    expect(document.querySelector('h1')).not.toBeNull();
  });
});
