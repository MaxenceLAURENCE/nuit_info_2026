import { renderTitle, type Page } from '../dom';
import { creerEntree } from '../entree/entree';
import { t } from '../i18n/i18n';

// La page est le musée lui-même : son titre ne sert qu’aux lecteurs d’écran.
export const renderTraversee: Page = (container) => {
  renderTitle(container, t({ fr: 'Le musée', en: 'The museum' }));
  container.querySelector('h1')?.classList.add('invisible');
  container.append(creerEntree(container.ownerDocument));
};
