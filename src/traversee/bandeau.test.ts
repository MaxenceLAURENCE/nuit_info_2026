import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setLang } from '../i18n/i18n';
import { startBandeau } from './bandeau';
import { arreter, demarrer } from './evenements';

describe('bandeau de traversée', () => {
  let bandeau: HTMLElement;
  const message = () => bandeau.querySelector('p')?.textContent;
  const quiz = () => bandeau.querySelector('a') as HTMLAnchorElement;
  const stop = () => bandeau.querySelector('button') as HTMLButtonElement;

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
    expect(stop().hidden).toBe(true);
    expect(quiz().hidden).toBe(true);
  });

  it('applique les effets de chaque étape', () => {
    demarrer(10);
    expect(message()).toContain('1/5');
    expect(document.body.classList.contains('remous')).toBe(true);

    vi.advanceTimersByTime(10);
    expect(document.body.classList.contains('remous')).toBe(false);
    expect(document.body.classList.contains('tunnel')).toBe(true);

    vi.advanceTimersByTime(10);
    expect(message()).toContain('British');

    vi.advanceTimersByTime(20);
    expect(document.body.classList.contains('tunnel')).toBe(false);
    expect(quiz().hidden).toBe(false);
  });

  it('suit un changement de langue manuel', () => {
    demarrer(10);

    setLang('en');

    expect(message()).toContain('Rough water');
    expect(stop().textContent).toBe('Stop the crossing');
  });

  it('retire tout avec le bouton d’arrêt', () => {
    demarrer(10);
    vi.advanceTimersByTime(10);

    stop().click();

    expect(message()).toBe('');
    expect(document.body.classList.contains('tunnel')).toBe(false);
  });
});
