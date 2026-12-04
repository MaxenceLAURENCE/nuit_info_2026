import { describe, expect, it } from 'vitest';

describe('main', () => {
  it('démarre l’application', async () => {
    document.body.innerHTML = '<a class="skip-link"></a><button id="langue"></button><p id="connexion"></p><div id="bandeau"></div><main id="app"></main>';

    await import('./main');

    expect(document.querySelector('h1')).not.toBeNull();
  });
});
