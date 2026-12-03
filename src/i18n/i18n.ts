export type Lang = 'fr' | 'en';
export type Texte = Record<Lang, string>;

const KEY = 'musee.langue';

export function getLang(): Lang {
  return localStorage.getItem(KEY) === 'en' ? 'en' : 'fr';
}

export function setLang(lang: Lang): void {
  localStorage.setItem(KEY, lang);
  window.dispatchEvent(new Event('langchange'));
}

export function t(texte: Texte): string {
  return texte[getLang()];
}

// Traduit les éléments portant les attributs data-fr et data-en.
export function applyTranslations(doc: Document): void {
  const lang = getLang();
  doc.documentElement.lang = lang;
  for (const element of doc.querySelectorAll('[data-fr][data-en]')) {
    element.textContent = element.getAttribute(`data-${lang}`);
  }
}
