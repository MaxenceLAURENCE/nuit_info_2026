import { beforeEach, describe, expect, it, vi } from 'vitest';
import { applyTranslations, getLang, setLang, t } from './i18n';

describe('i18n', () => {
  beforeEach(() => localStorage.clear());

  it('est en français par défaut', () => {
    expect(getLang()).toBe('fr');
    expect(t({ fr: 'Salles', en: 'Rooms' })).toBe('Salles');
  });

  it('mémorise la langue et prévient l’application', () => {
    const listener = vi.fn();
    window.addEventListener('langchange', listener);

    setLang('en');

    expect(getLang()).toBe('en');
    expect(t({ fr: 'Salles', en: 'Rooms' })).toBe('Rooms');
    expect(listener).toHaveBeenCalledOnce();
    window.removeEventListener('langchange', listener);
  });

  it('traduit les éléments marqués et la langue du document', () => {
    document.body.innerHTML = '<a data-fr="Salles" data-en="Rooms"></a>';

    applyTranslations(document);
    expect(document.body.textContent).toBe('Salles');

    setLang('en');
    applyTranslations(document);
    expect(document.body.textContent).toBe('Rooms');
    expect(document.documentElement.lang).toBe('en');
  });
});
