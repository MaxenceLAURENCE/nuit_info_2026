import { getLang, setLang, type Lang, type Texte } from '../i18n/i18n';

// La traversée sous la Manche ne se voit pas : on la ressent pendant la visite.
export interface Evenement {
  message: Texte;
  ombre?: boolean;
  secousse?: boolean;
  pause?: boolean;
  langue?: Lang;
}

export const evenements: Evenement[] = [
  {
    secousse: true,
    message: {
      fr: 'Remous sous la Manche : accrochez-vous !',
      en: 'Rough water in the Channel: hold on!',
    },
  },
  {
    ombre: true,
    message: {
      fr: 'Passage dans le tunnel : le musée passe en mode sombre.',
      en: 'Entering the tunnel: the museum switches to dark mode.',
    },
  },
  {
    langue: 'en',
    message: {
      fr: 'Contrôle britannique : le musée passe en anglais.',
      en: 'British border control: the museum is now in English.',
    },
  },
  {
    pause: true,
    message: {
      fr: 'Pause en famille : répondez à la question pour reprendre la visite.',
      en: 'Family break: answer the question to carry on with the visit.',
    },
  },
];

// À la fin du contrôle britannique, on annonce le retour côté français.
export const retour: Evenement = {
  message: {
    fr: 'Retour côté français : le musée repasse en français.',
    en: 'Back on the French side: the museum returns to your language.',
  },
};

export const DUREE = 12000;
export const DUREE_RETOUR = 5000;

let courant: Evenement | undefined;
let precedent: Evenement | undefined;
let langueInitiale: Lang = 'fr';
let minuteur: number | undefined;

export function evenementCourant(): Evenement | undefined {
  return courant;
}

// Ne change la langue que si nécessaire, pour ne pas redessiner la page pour rien.
function utiliserLangue(langue: Lang): void {
  if (langue !== getLang()) {
    setLang(langue);
  }
}

function prevenir(): void {
  window.dispatchEvent(new Event('traverseechange'));
}

export function arreter(): void {
  window.clearTimeout(minuteur);
  if (!courant) {
    return;
  }
  courant = undefined;
  utiliserLangue(langueInitiale);
  prevenir();
}

// Fin naturelle d’un événement : après l’anglais, le retour est annoncé.
function passer(): void {
  const fini = courant;
  arreter();
  if (fini?.langue) {
    courant = retour;
    prevenir();
    minuteur = window.setTimeout(arreter, DUREE_RETOUR);
  }
}

// Un événement au hasard, jamais deux fois le même de suite.
export function surprendre(hasard = Math.random): void {
  if (courant) {
    return;
  }
  const possibles = evenements.filter((evenement) => evenement !== precedent);
  const choisi = possibles[Math.floor(hasard() * possibles.length)] as Evenement;
  courant = choisi;
  precedent = choisi;
  langueInitiale = getLang();
  utiliserLangue(choisi.langue ?? langueInitiale);
  prevenir();
  // La pause en famille dure le temps de répondre à sa question.
  if (!choisi.pause) {
    minuteur = window.setTimeout(passer, DUREE);
  }
}
