import { renderTitle } from './dom';
import { applyTranslations, getLang, setLang, t, type Texte } from './i18n/i18n';
import { renderQuiz } from './quiz/quiz';
import { startRouter, type Routes } from './router';
import { renderSalles } from './salles/salles';
import { startBandeau } from './traversee/bandeau';
import { startConnectionStatus } from './traversee/connexion';
import { renderTraversee } from './traversee/traversee';
import { renderVisite } from './visite/visite';

const nomDuMusee: Texte = {
  fr: 'Musée des réussites de l’Humanité',
  en: 'Museum of Human Achievements',
};

export const routes: Routes = {
  '/': (container) => renderTitle(container, t(nomDuMusee)),
  '/salles': renderSalles,
  '/visite': renderVisite,
  '/traversee': renderTraversee,
  '/quiz': renderQuiz,
};

function required(doc: Document, selector: string): HTMLElement {
  const element = doc.querySelector<HTMLElement>(selector);
  if (!element) {
    throw new Error(`Élément ${selector} introuvable`);
  }
  return element;
}

function translate(doc: Document): void {
  applyTranslations(doc);
  doc.title = t(nomDuMusee);
}

export function startApp(win: Window): void {
  const doc = win.document;
  const container = required(doc, '#app');
  const toggle = required(doc, '#langue');
  const connexion = required(doc, '#connexion');
  const bandeau = required(doc, '#bandeau');
  const evitement = required(doc, '.skip-link');

  translate(doc);
  const render = startRouter(win, container, routes);
  startConnectionStatus(win, connexion);
  startBandeau(win, bandeau);

  // Le hash sert au routage : le lien d’évitement ne doit pas le modifier.
  evitement.addEventListener('click', (event) => {
    event.preventDefault();
    container.focus();
  });
  toggle.addEventListener('click', () => setLang(getLang() === 'fr' ? 'en' : 'fr'));
  win.addEventListener('langchange', () => {
    translate(doc);
    render();
  });
}
