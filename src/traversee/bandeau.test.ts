import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setLang } from '../i18n/i18n';
import { startBandeau } from './bandeau';
import { arreter, DUREE, evenementCourant, surprendre } from './evenements';

describe('bulle de la traversée', () => {
  let bandeau: HTMLElement;
  const message = () => bandeau.querySelector('p')?.textContent;
  const corps = document.body.classList;

  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    bandeau = document.createElement('div');
    startBandeau(window, bandeau);
  });

  afterEach(() => {
    arreter();
    vi.useRealTimers();
  });

  it('est vide au repos', () => {
    expect(message()).toBe('');
  });

  it('fait trembler le musée, puis le laisse en paix', () => {
    surprendre(() => 0);
    expect(message()).toContain('Remous');
    expect(corps.contains('remous')).toBe(true);

    vi.advanceTimersByTime(DUREE);
    expect(message()).toBe('');
    expect(corps.contains('remous')).toBe(false);
  });

  it('assombrit le musée dans le tunnel', () => {
    while (!evenementCourant()?.ombre) {
      arreter();
      surprendre();
    }
    expect(corps.contains('tunnel')).toBe(true);
    expect(message()).toContain('tunnel');
  });

  it('suit un changement de langue manuel', () => {
    surprendre(() => 0);

    setLang('en');

    expect(message()).toContain('Rough water');
  });
});
