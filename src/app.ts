import { renderTitle } from './dom';
import { renderQuiz } from './quiz/quiz';
import { startRouter, type Routes } from './router';
import { renderSalles } from './salles/salles';
import { renderTraversee } from './traversee/traversee';
import { renderVisite } from './visite/visite';

export const routes: Routes = {
  '/': (container) => renderTitle(container, 'Musée des réussites de l’Humanité'),
  '/salles': renderSalles,
  '/visite': renderVisite,
  '/traversee': renderTraversee,
  '/quiz': renderQuiz,
};

export function startApp(win: Window): void {
  const container = win.document.querySelector<HTMLElement>('#app');
  if (!container) {
    throw new Error('Élément #app introuvable');
  }
  startRouter(win, container, routes);
}
