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

const portes: { href: string; icone: string; titre: Texte; description: Texte }[] = [
  {
    href: '#/frise',
    icone: '🕰️',
    titre: { fr: 'La frise 2006–2046', en: 'Timeline 2006–2046' },
    description: {
      fr: 'Quarante ans de réussites sur une seule ligne.',
      en: 'Forty years of achievements on a single line.',
    },
  },
  {
    href: '#/traversee',
    icone: '🏛️',
    titre: { fr: 'Le musée', en: 'The museum' },
    description: {
      fr: 'Poussez la porte, parcourez les couloirs et vivez la traversée sous la Manche.',
      en: 'Open the door, walk the corridors and live the Channel crossing.',
    },
  },
  {
    href: '#/quiz',
    icone: '🎲',
    titre: { fr: 'Pause en famille', en: 'Family Break' },
    description: {
      fr: 'Un quiz pour démêler les réussites réelles du futur imaginé.',
      en: 'A quiz mixing real achievements and an imagined future.',
    },
  },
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
