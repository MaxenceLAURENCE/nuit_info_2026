import { renderTitle, type Page } from '../dom';
import { t } from '../i18n/i18n';
import { demarrer } from './evenements';

export const renderTraversee: Page = (container) => {
  renderTitle(container, t({ fr: 'Traversée sous la Manche', en: 'Channel Crossing' }));

  const doc = container.ownerDocument;
  const intro = doc.createElement('p');
  intro.textContent = t({
    fr: 'Vivez la traversée en une minute : le musée réagit à chaque événement, même sans réseau.',
    en: 'Experience the crossing in one minute: the museum reacts to each event, even offline.',
  });
  const bouton = doc.createElement('button');
  bouton.type = 'button';
  bouton.textContent = t({ fr: 'Démarrer la traversée', en: 'Start the crossing' });
  bouton.addEventListener('click', () => demarrer());
  container.append(intro, bouton);
};
