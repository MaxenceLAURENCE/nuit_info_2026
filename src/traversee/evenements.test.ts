import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getLang, setLang } from '../i18n/i18n';
import { arreter, avancer, demarrer, DUREE_ETAPE, etapeCourante, etapes, numeroEtape } from './evenements';

describe('traversée', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    arreter();
    vi.useRealTimers();
  });

  it('enchaîne les étapes et s’arrête sur la pause', () => {
    const langues: string[] = [];

    demarrer();
    for (const etape of etapes) {
      expect(etapeCourante()).toBe(etape);
      langues.push(getLang());
      vi.advanceTimersByTime(DUREE_ETAPE);
    }

    expect(langues).toEqual(['fr', 'fr', 'en', 'fr', 'fr']);
    expect(etapeCourante()?.pause).toBe(true);
    expect(numeroEtape()).toBe(etapes.length);
  });

  it('rend sa langue à un utilisateur anglophone', () => {
    setLang('en');
    demarrer(10);

    vi.advanceTimersByTime(30);
    expect(getLang()).toBe('fr');

    vi.advanceTimersByTime(10);
    expect(getLang()).toBe('en');
  });

  it('s’arrête à la demande et restaure la langue', () => {
    demarrer(10);
    vi.advanceTimersByTime(20);

    arreter();
    vi.advanceTimersByTime(100);

    expect(etapeCourante()).toBeUndefined();
    expect(getLang()).toBe('fr');
  });

  it('repart du début si on la relance', () => {
    demarrer(10);
    vi.advanceTimersByTime(20);

    demarrer(10);

    expect(numeroEtape()).toBe(1);
    expect(getLang()).toBe('fr');
  });

  it('avance à la demande puis reprend le minuteur', () => {
    demarrer(10);
    vi.advanceTimersByTime(5);

    avancer();
    expect(numeroEtape()).toBe(2);

    vi.advanceTimersByTime(9);
    expect(numeroEtape()).toBe(2);
    vi.advanceTimersByTime(1);
    expect(numeroEtape()).toBe(3);
  });

  it('n’avance ni au repos ni après la dernière étape', () => {
    avancer();
    expect(numeroEtape()).toBe(0);

    demarrer(10);
    for (let i = 0; i < etapes.length + 2; i += 1) {
      avancer();
    }
    expect(numeroEtape()).toBe(etapes.length);
  });

  it('ne prévient pas quand rien n’est en cours', () => {
    const listener = vi.fn();
    window.addEventListener('traverseechange', listener);

    arreter();

    expect(listener).not.toHaveBeenCalled();
    window.removeEventListener('traverseechange', listener);
  });
});
