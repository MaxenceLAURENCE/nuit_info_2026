import { renderTitle, type Page } from '../dom';
import { t, type Texte } from '../i18n/i18n';

export const nomDuMusee: Texte = {
  fr: 'Musée des réussites de l’Humanité',
  en: 'Museum of Human Achievements',
};

const textes: Texte[] = [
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
  salle: string,
  titre: [string, string],
  description: [string, string],
) => ({
  href,
  salle,
  titre: { fr: titre[0], en: titre[1] },
  description: { fr: description[0], en: description[1] },
});

const portes = [
  creerPorte(
    '#/frise',
    'I',
    ['La frise 2006–2046', 'Timeline 2006–2046'],
    ['Quarante ans de réussites sur une seule ligne.', 'Forty years of achievements on a single line.'],
  ),
  creerPorte(
    '#/traversee',
    'II',
    ['Le musée', 'The museum'],
    [
      'Poussez la porte, parcourez les couloirs et vivez la traversée sous la Manche, quiz en famille compris.',
      'Open the door, walk the corridors and live the Channel crossing, family quiz included.',
    ],
  ),
];

function creer<K extends keyof HTMLElementTagNameMap>(
  doc: Document,
  balise: K,
  classe: string,
  texte = '',
): HTMLElementTagNameMap[K] {
  const element = doc.createElement(balise);
  element.className = classe;
  element.textContent = texte;
  return element;
}

// L’accueil est l’affiche de l’exposition, suivie du plan des salles.
export const renderAccueil: Page = (container) => {
  renderTitle(container, t(nomDuMusee));

  const doc = container.ownerDocument;
  const titre = container.querySelector('h1') as HTMLElement;
  const affiche = creer(doc, 'section', 'affiche');
  affiche.append(
    creer(doc, 'p', 'affiche-surtitre', t({ fr: 'Exposition permanente', en: 'Permanent exhibition' })),
    titre,
    creer(doc, 'p', 'affiche-dates', '2006 — 2046'),
  );

  const recit = creer(doc, 'div', 'recit');
  recit.append(...textes.map((texte) => creer(doc, 'p', '', t(texte))));

  const plan = creer(doc, 'ol', 'plan');
  plan.setAttribute('aria-label', t({ fr: 'Plan du musée', en: 'Museum map' }));
  for (const porte of portes) {
    const lien = creer(doc, 'a', 'salle');
    lien.href = porte.href;
    const fleche = creer(doc, 'span', 'salle-fleche', '→');
    // Décor : le nom de la salle suffit aux lecteurs d’écran.
    fleche.setAttribute('aria-hidden', 'true');
    lien.append(
      creer(doc, 'span', 'salle-numero', `${t({ fr: 'Salle', en: 'Room' })} ${porte.salle}`),
      creer(doc, 'h2', '', t(porte.titre)),
      creer(doc, 'p', '', t(porte.description)),
      fleche,
    );
    const element = creer(doc, 'li', '');
    element.append(lien);
    plan.append(element);
  }
  container.replaceChildren(affiche, recit, plan);
};
