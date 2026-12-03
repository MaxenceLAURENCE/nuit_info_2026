import { renderTitle } from './dom';
import { applyTranslations, getLang, setLang, t } from './i18n/i18n';
import { renderQuiz } from './quiz/quiz';
import { startRouter, type Routes } from './router';
import { renderSalles } from './salles/salles';
import { startConnectionStatus } from './traversee/connexion';
import { renderTraversee } from './traversee/traversee';
import { renderVisite } from './visite/visite';

export const routes: Routes = {
  '/': (container) =>
    renderTitle(
      container,
      t({ fr: 'Musée des réussites de l’Humanité', en: 'Museum of Human Achievements' }),
    ),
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

export function startApp(win: Window): void {
  const doc = win.document;
  const container = required(doc, '#app');
  const toggle = required(doc, '#langue');
  const banner = required(doc, '#connexion');

  applyTranslations(doc);
  const render = startRouter(win, container, routes);
  startConnectionStatus(win, banner);

  toggle.addEventListener('click', () => setLang(getLang() === 'fr' ? 'en' : 'fr'));
  win.addEventListener('langchange', () => {
    applyTranslations(doc);
    render();
  });
}
