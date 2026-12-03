import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setLang } from '../i18n/i18n';
import { startConnectionStatus } from './connexion';

describe('startConnectionStatus', () => {
  let banner: HTMLElement;

  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    banner = document.createElement('p');
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('reste vide en ligne', () => {
    startConnectionStatus(window, banner);

    expect(banner.textContent).toBe('');
  });

  it('signale une application ouverte hors connexion', () => {
    vi.spyOn(window.navigator, 'onLine', 'get').mockReturnValue(false);

    startConnectionStatus(window, banner);

    expect(banner.textContent).toContain('hors connexion');
  });

  it('suit la coupure puis le retour du réseau', () => {
    startConnectionStatus(window, banner, 100);

    window.dispatchEvent(new Event('offline'));
    expect(banner.dataset.etat).toBe('offline');

    window.dispatchEvent(new Event('online'));
    expect(banner.textContent).toContain('rétablie');

    vi.advanceTimersByTime(100);
    expect(banner.textContent).toBe('');
  });

  it('garde le message si le réseau recoupe aussitôt', () => {
    startConnectionStatus(window, banner, 100);

    window.dispatchEvent(new Event('online'));
    window.dispatchEvent(new Event('offline'));
    vi.advanceTimersByTime(100);

    expect(banner.dataset.etat).toBe('offline');
  });

  it('traduit le message affiché', () => {
    startConnectionStatus(window, banner);
    window.dispatchEvent(new Event('offline'));

    setLang('en');

    expect(banner.textContent).toContain('offline');
    expect(banner.textContent).toContain('You are');
  });
});
