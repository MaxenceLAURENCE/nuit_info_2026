import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getLang, setLang } from '../i18n/i18n';
import {
  arreter,
  DUREE,
  DUREE_RETOUR,
  evenementCourant,
  evenements,
  retour,
  surprendre,
  type Evenement,
} from './evenements';

function jusquAuControle(): void {
  while (evenementCourant()?.langue !== 'en') {
    arreter();
    surprendre();
  }
}

describe('traversée ressentie', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    arreter();
    vi.useRealTimers();
  });

  it('fait ressentir un événement, puis le laisse passer', () => {
    surprendre(() => 0);
    expect(evenementCourant()?.secousse).toBe(true);

    vi.advanceTimersByTime(DUREE);
    expect(evenementCourant()).toBeUndefined();
  });

  it('garde la pause en famille jusqu’à ce qu’on reprenne la visite', () => {
    while (!evenementCourant()?.pause) {
      arreter();
      surprendre();
    }

    vi.advanceTimersByTime(DUREE * 10);
    expect(evenementCourant()?.pause).toBe(true);
  });

  it('ne répète jamais deux fois de suite le même événement', () => {
    const vus: (Evenement | undefined)[] = [];
    for (let i = 0; i < 6; i += 1) {
      surprendre(() => 0);
      vus.push(evenementCourant());
      arreter();
    }
    for (let i = 1; i < vus.length; i += 1) {
      expect(vus[i]).not.toBe(vus[i - 1]);
    }
  });

  it('attend la fin d’un événement avant le suivant', () => {
    surprendre(() => 0);
    const premier = evenementCourant();

    surprendre(() => 0.99);

    expect(evenementCourant()).toBe(premier);
  });

  it('passe en anglais au contrôle britannique, puis rend la langue', () => {
    jusquAuControle();
    expect(getLang()).toBe('en');

    vi.advanceTimersByTime(DUREE);
    expect(getLang()).toBe('fr');
    // Le retour côté français est annoncé, puis s’efface.
    expect(evenementCourant()).toBe(retour);

    vi.advanceTimersByTime(DUREE_RETOUR);
    expect(evenementCourant()).toBeUndefined();
  });

  it('prévient sans émoji, en phrases courtes', () => {
    for (const { message } of [...evenements, retour]) {
      for (const phrase of [message.fr, message.en]) {
        expect(phrase).not.toMatch(/\p{Extended_Pictographic}/u);
        expect(phrase.length).toBeLessThan(80);
      }
    }
  });

  it('laisse en anglais un visiteur anglophone', () => {
    setLang('en');
    const listener = vi.fn();
    window.addEventListener('langchange', listener);
    jusquAuControle();
    arreter();

    expect(getLang()).toBe('en');
    expect(listener).not.toHaveBeenCalled();
    window.removeEventListener('langchange', listener);
  });

  it('ne prévient pas quand rien n’est en cours', () => {
    const listener = vi.fn();
    window.addEventListener('traverseechange', listener);

    arreter();

    expect(listener).not.toHaveBeenCalled();
    window.removeEventListener('traverseechange', listener);
  });
});
