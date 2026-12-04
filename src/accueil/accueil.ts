import { renderTitle, type Page } from '../dom';
import { t, type Texte } from '../i18n/i18n';

export const nomDuMusee: Texte = {
  fr: 'Musée des réussites de l’Humanité',
  en: 'Museum of Human Achievements',
};

const recit: Texte[] = [
  {
    fr: 'Nous revenons de 2046. Malgré des événements parfois terribles, l’Humanité a trouvé comment vivre et se développer de manière intelligente.',
    en: 'We have just come back from 2046. Despite some terrible events, Humanity found a way to live and grow wisely.',
  },
  {
    fr: 'Nos souvenirs s’effacent déjà. Ce musée les garde, pour transmettre, inspirer et donner envie de construire cet avenir.',
    en: 'Our memories are already fading. This museum keeps them, to share, to inspire and to make you want to build that future.',
  },
];

const creerPorte = (
  href: string,
  icone: string,
  titre: [string, string],
  description: [string, string],
) => ({
  href,
  icone,
  titre: { fr: titre[0], en: titre[1] },
  description: { fr: description[0], en: description[1] },
});

const portes = [
  creerPorte(
    '#/salles',
    '🏛️',
    ['Salles thématiques', 'Themed rooms'],
    ['Parcourez les réussites de l’Humanité, salle par salle.', 'Explore Human achievements, room by room.'],
  ),
  creerPorte(
    '#/visite',
    '🧭',
    ['Visite guidée', 'Guided tour'],
    ['Laissez-vous guider d’une réussite à l’autre.', 'Let us guide you from one achievement to the next.'],
  ),
  creerPorte(
    '#/traversee',
    '🚆',
    ['Traversée sous la Manche', 'Channel Crossing'],
    ['Le musée vous accompagne à bord du Shuttle, même sans réseau.', 'The museum travels with you on board the Shuttle, even offline.'],
  ),
  creerPorte(
    '#/quiz',
    '🎲',
    ['Pause en famille', 'Family Break'],
    ['Un quiz pour démêler les réussites réelles du futur imaginé.', 'A quiz mixing real achievements and an imagined future.'],
  ),
];

export const renderAccueil: Page = (container) => {
  renderTitle(container, t(nomDuMusee));

  const doc = container.ownerDocument;
  for (const texte of recit) {
    const paragraphe = doc.createElement('p');
    paragraphe.textContent = t(texte);
    container.append(paragraphe);
  }

  const entrees = doc.createElement('div');
  entrees.className = 'grid portes';
  for (const porte of portes) {
    const lien = doc.createElement('a');
    lien.className = 'card porte';
    lien.href = porte.href;
    const icone = doc.createElement('span');
    icone.className = 'porte-icone';
    // Décor : le titre suffit aux lecteurs d’écran.
    icone.setAttribute('aria-hidden', 'true');
    icone.textContent = porte.icone;
    const titre = doc.createElement('h2');
    titre.textContent = t(porte.titre);
    const description = doc.createElement('p');
    description.textContent = t(porte.description);
    lien.append(icone, titre, description);
    entrees.append(lien);
  }
  container.append(entrees);
};
