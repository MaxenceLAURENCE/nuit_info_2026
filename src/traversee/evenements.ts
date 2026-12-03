import { getLang, setLang, type Lang, type Texte } from '../i18n/i18n';

export interface Etape {
  message: Texte;
  // Position du train entre Calais (0) et Folkestone (100).
  trajet: number;
  ombre?: boolean;
  secousse?: boolean;
  pause?: boolean;
  langue?: Lang;
}

export const etapes: Etape[] = [
  {
    trajet: 25,
    secousse: true,
    message: {
      fr: '🌊 Remous sous la Manche : accrochez-vous !',
      en: '🌊 Rough water in the Channel: hold on!',
    },
  },
  {
    trajet: 60,
    ombre: true,
    message: {
      fr: '🌑 Passage dans le tunnel : l’ombre tombe sur le musée.',
      en: '🌑 Entering the tunnel: a shadow falls over the museum.',
    },
  },
  {
    trajet: 100,
    ombre: true,
    langue: 'en',
    message: {
      fr: '🇬🇧 Contrôle britannique : le musée passe en anglais.',
      en: '🇬🇧 British border control: the museum is now in English.',
    },
  },
  {
    trajet: 0,
    langue: 'fr',
    message: {
      fr: '🇫🇷 Retour côté français : le musée repasse en français.',
      en: '🇫🇷 Back on the French side: the museum is now in French.',
    },
  },
  {
    trajet: 0,
    pause: true,
    message: {
      fr: '🎲 Pause en famille : un quiz pour passer le temps ?',
      en: '🎲 Family break: how about a quiz to pass the time?',
    },
  },
];

export const DUREE_ETAPE = 12000;

let position = -1;
let langueInitiale: Lang = 'fr';
let minuteur: number | undefined;
let dureeEtape = DUREE_ETAPE;

export function etapeCourante(): Etape | undefined {
  return etapes[position];
}

export function numeroEtape(): number {
  return position + 1;
}

// Ne change la langue que si nécessaire, pour ne pas redessiner la page à chaque étape.
function utiliserLangue(langue: Lang): void {
  if (langue !== getLang()) {
    setLang(langue);
  }
}

function prevenir(): void {
  window.dispatchEvent(new Event('traverseechange'));
}

function aller(cible: number): void {
  window.clearTimeout(minuteur);
  position = cible;
  utiliserLangue(etapeCourante()?.langue ?? langueInitiale);
  prevenir();
  if (position < etapes.length - 1) {
    minuteur = window.setTimeout(() => aller(position + 1), dureeEtape);
  }
}

export function arreter(): void {
  if (position < 0) {
    return;
  }
  window.clearTimeout(minuteur);
  position = -1;
  utiliserLangue(langueInitiale);
  prevenir();
}

export function demarrer(duree = DUREE_ETAPE): void {
  arreter();
  langueInitiale = getLang();
  dureeEtape = duree;
  aller(0);
}

// Passe à l’événement suivant sans attendre, pour une démonstration.
export function avancer(): void {
  if (position >= 0 && position < etapes.length - 1) {
    aller(position + 1);
  }
}
