import { creerElement as creer } from '../dom';
import { AUJOURDHUI, jalons } from '../frise/jalons';
import { t, type Texte } from '../i18n/i18n';
import { creerPause } from '../quiz/pause';
import { surprendre } from '../traversee/evenements';
import autres from './oeuvres.json';

export interface Oeuvre {
  annee: number;
  titre: Texte;
  detail: Texte;
}

// Les réussites de la frise et celles que seul le musée expose, dans l’ordre du temps.
export const oeuvres: Oeuvre[] = [...jalons, ...autres].sort((a, b) => a.annee - b.annee);

export const couloirs: { nom: Texte; jusqua: number }[] = [
  { nom: { fr: 'Les découvertes', en: 'Discoveries' }, jusqua: 2015 },
  { nom: { fr: 'Les grands élans', en: 'Great leaps' }, jusqua: AUJOURDHUI },
  { nom: { fr: 'Les souvenirs du futur', en: 'Memories of the future' }, jusqua: 2046 },
];

// Défilement nécessaire pour parcourir une travée, qui porte deux œuvres.
export const PAS = 420;
// Au départ, on se tient un peu avant la première travée. Plus loin, à chaque
// travée entière, on est exactement face à ses deux œuvres.
export const RECUL = 0.9;
// Un quart de tour : on regarde un mur bien en face.
const FACE = 90;

// La dernière année a son propre mur, au bout du musée.
const derniere = oeuvres.at(-1) as Oeuvre;
const surLesCotes = oeuvres.slice(0, -1);
export const TRAVEES = surLesCotes.length / 2;

const marches: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 };
const quarts: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };

// La page est redessinée au changement de langue : on reste au même endroit,
// tourné du même côté.
let position = 0;
let tour = 0;

// La traversée se ressent en marchant : un événement toutes les deux à quatre travées.
let dernierPas = -RECUL;
let parcouru = 0;
let prochain = 2;

const borner = (angle: number): number => Math.min(FACE, Math.max(-FACE, angle));

function rangDuCouloir(annee: number): number {
  return couloirs.findIndex(({ jusqua }) => annee <= jusqua);
}

function nomDuCouloir(rang: number): string {
  const couloir = couloirs[rang] as (typeof couloirs)[number];
  return `${t({ fr: 'Couloir', en: 'Corridor' })} ${rang + 1} · ${t(couloir.nom)}`;
}

function tableau(doc: Document, oeuvre: Oeuvre, ouvrir: (o: Oeuvre, b: HTMLElement) => void): HTMLElement {
  const cadre = creer(doc, 'button', 'oeuvre');
  cadre.type = 'button';
  cadre.classList.toggle('futur', oeuvre.annee > AUJOURDHUI);
  cadre.setAttribute('aria-label', `${oeuvre.annee} · ${t(oeuvre.titre)}`);
  cadre.append(
    creer(doc, 'span', 'oeuvre-titre', t(oeuvre.titre)),
    creer(doc, 'span', 'oeuvre-annee', String(oeuvre.annee)),
  );
  cadre.addEventListener('click', () => ouvrir(oeuvre, cadre));
  return cadre;
}

function creerFiche(doc: Document): {
  fiche: HTMLElement;
  ouvrir: (oeuvre: Oeuvre, cadre: HTMLElement) => void;
} {
  // La fiche d’une œuvre ne s’ouvre que lorsqu’on clique dessus.
  const fiche = creer(doc, 'div', 'fiche');
  fiche.hidden = true;
  fiche.setAttribute('role', 'dialog');
  let origine: HTMLElement | undefined;

  const fermer = (): void => {
    fiche.hidden = true;
    origine?.focus({ preventScroll: true });
  };

  const ouvrir = (oeuvre: Oeuvre, cadre: HTMLElement): void => {
    origine = cadre;
    const bouton = creer(doc, 'button', 'fermer', t({ fr: 'Fermer', en: 'Close' }));
    bouton.type = 'button';
    bouton.addEventListener('click', fermer);
    fiche.setAttribute('aria-label', t(oeuvre.titre));
    fiche.replaceChildren(
      creer(doc, 'p', 'fiche-couloir', nomDuCouloir(rangDuCouloir(oeuvre.annee))),
      creer(doc, 'h3', '', `${oeuvre.annee} · ${t(oeuvre.titre)}`),
      creer(doc, 'p', '', t(oeuvre.detail)),
      bouton,
    );
    fiche.hidden = false;
    bouton.focus({ preventScroll: true });
  };

  fiche.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      fermer();
    }
  });

  return { fiche, ouvrir };
}

interface Travee {
  rang: number;
  plans: HTMLElement[];
}

function creerTravee(
  doc: Document,
  rang: number,
  ouvrir: (o: Oeuvre, b: HTMLElement) => void,
): Travee {
  const paire = rang < 0 ? [] : surLesCotes.slice(rang * 2, rang * 2 + 2);
  const couloir = Math.max(0, rangDuCouloir(paire[0]?.annee ?? 0));
  const plan = (classe: string): HTMLDivElement => {
    const element = creer(doc, 'div', `${classe} teinte-${couloir + 1}`);
    element.style.setProperty('--rang', String(rang));
    return element;
  };
  const gauche = plan('paroi gauche');
  const droite = plan('paroi droite');
  const sol = plan('sol');
  const plafond = plan('plafond');
  const arche = plan('arche');
  [gauche, droite].forEach((paroi, cote) => {
    const oeuvre = paire[cote];
    if (oeuvre) {
      paroi.append(tableau(doc, oeuvre, ouvrir));
    }
  });
  sol.setAttribute('aria-hidden', 'true');
  plafond.setAttribute('aria-hidden', 'true');
  arche.setAttribute('aria-hidden', 'true');
  const plans: HTMLElement[] = [gauche, droite, sol, plafond, arche];

  // Une enseigne annonce chaque nouveau couloir.
  const precedente = surLesCotes[rang * 2 - 2];
  if (paire[0] && (!precedente || couloir !== rangDuCouloir(precedente.annee))) {
    const panneau = plan('panneau');
    panneau.append(creer(doc, 'span', 'enseigne', nomDuCouloir(couloir)));
    plans.push(panneau);
  }
  return { rang, plans };
}

function planEstVisible(plan: HTMLElement, visible: boolean, distance: number): boolean {
  return visible && (!plan.classList.contains('arche') || distance >= 0.5);
}

function mettreAJourVisibilite(
  monde: HTMLElement,
  travees: Travee[],
  fond: HTMLElement,
  ici: number,
): void {
  monde.style.setProperty('--marche', String(ici));
  for (const { rang, plans } of travees) {
    // Seules les travées proches sont dessinées, les plus lointaines s’assombrissent.
    // Ce qui est derrière le visiteur est retiré : le navigateur le dessine mal.
    const distance = rang - ici;
    const visible = distance > -1 && distance < 5;
    // Par paliers : le décor n’est pas repeint à chaque pas.
    const ombre = Math.min(0.9, Math.max(0, Math.round(distance * 2) / 10));
    for (const plan of plans) {
      plan.style.visibility = planEstVisible(plan, visible, distance) ? '' : 'hidden';
      plan.style.setProperty('--ombre', String(ombre));
    }
  }
  fond.style.visibility = TRAVEES - ici < 5 ? '' : 'hidden';
}

function attacherGlissement(
  galerie: HTMLElement,
  monde: HTMLElement,
  tourner: (angle: number) => void,
  cadrer: () => void,
): void {
  // Glisser à la souris ou au doigt fait tourner la tête.
  let prise: { x: number; tour: number } | undefined;
  let glisse = false;

  galerie.addEventListener('pointerdown', (event) => {
    prise = { x: event.clientX, tour };
    glisse = false;
  });
  galerie.addEventListener('pointermove', (event) => {
    if (!prise) {
      return;
    }
    const ecart = event.clientX - prise.x;
    if (glisse || Math.abs(ecart) > 6) {
      glisse = true;
      monde.classList.add('glisse');
      tourner(prise.tour - ecart * 0.25);
    }
  });
  const lacher = (): void => {
    if (prise && glisse) {
      monde.classList.remove('glisse');
      cadrer();
    }
    prise = undefined;
  };
  for (const fin of ['pointerup', 'pointercancel', 'pointerleave']) {
    galerie.addEventListener(fin, lacher);
  }
  // Un glissement n’est pas un clic sur l’œuvre.
  galerie.addEventListener(
    'click',
    (event) => {
      if (glisse) {
        event.stopPropagation();
        glisse = false;
      }
    },
    true,
  );
}

function attacherClavier(
  galerie: HTMLElement,
  tourner: (angle: number) => void,
  cadrer: () => void,
): void {
  // Au clavier : haut et bas pour marcher, gauche et droite pour se tourner.
  galerie.addEventListener('keydown', (event) => {
    const pas = marches[event.key];
    const quart = quarts[event.key];
    if (pas) {
      event.preventDefault();
      galerie.scrollTop += (pas * PAS) / 2;
    } else if (quart) {
      event.preventDefault();
      tourner(tour + quart * FACE);
      cadrer();
    }
  });
}

export function creerCouloirs(doc: Document): HTMLElement {
  const musee = creer(doc, 'div', 'musee');
  const galerie = creer(doc, 'div', 'couloirs');
  galerie.tabIndex = 0;
  galerie.setAttribute('role', 'region');
  galerie.setAttribute('aria-label', t({ fr: 'Couloirs du musée', en: 'Museum corridors' }));

  const { fiche, ouvrir } = creerFiche(doc);
  const vue = creer(doc, 'div', 'vue');
  const oeil = creer(doc, 'div', 'oeil');
  const monde = creer(doc, 'div', 'monde');
  const travees: Travee[] = [];

  // La travée -1 est le vestibule : sans œuvre, elle entoure le visiteur à l’entrée.
  for (let rang = -1; rang < TRAVEES; rang += 1) {
    const travee = creerTravee(doc, rang, ouvrir);
    travees.push(travee);
    monde.append(...travee.plans);
  }

  const fond = creer(doc, 'div', 'fond');
  fond.style.setProperty('--rang', String(TRAVEES));
  fond.append(
    creer(doc, 'p', '', t({ fr: 'Fin du musée', en: 'End of the museum' })),
    tableau(doc, derniere, ouvrir),
  );
  monde.append(fond);
  oeil.append(monde);
  vue.append(oeil);

  const parcours = creer(doc, 'div', 'parcours');
  parcours.style.height = `${(TRAVEES - 1 + RECUL) * PAS}px`;
  galerie.append(vue, parcours);

  const marche = (): number => Math.min(TRAVEES - 1, galerie.scrollTop / PAS - RECUL);
  const avancer = (): void => mettreAJourVisibilite(monde, travees, fond, marche());
  const tourner = (angle: number): void => {
    tour = borner(angle);
    monde.style.setProperty('--tour', `${tour}deg`);
  };
  // Presque de côté : on se place bien en face de l’œuvre la plus proche.
  const cadrer = (): void => {
    if (Math.abs(tour) >= 55) {
      tourner(Math.sign(tour) * FACE);
      galerie.scrollTop = (Math.max(0, Math.round(marche())) + RECUL) * PAS;
      avancer();
    } else if (Math.abs(tour) < 12) {
      tourner(0);
    }
  };

  attacherGlissement(galerie, monde, tourner, cadrer);
  attacherClavier(galerie, tourner, cadrer);
  const ressentir = (): void => {
    const pas = marche();
    parcouru += Math.abs(pas - dernierPas);
    dernierPas = pas;
    if (parcouru >= prochain) {
      parcouru = 0;
      prochain = 2 + Math.random() * 2;
      surprendre();
    }
  };
  galerie.addEventListener('scroll', () => {
    position = galerie.scrollTop;
    avancer();
    ressentir();
  });

  tourner(tour);
  avancer();
  // La position ne peut être rendue qu’une fois la galerie placée dans la page.
  queueMicrotask(() => {
    galerie.scrollTop = position;
    avancer();
  });

  musee.append(galerie, fiche, creerPause(doc));
  return musee;
}
