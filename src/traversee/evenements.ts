import { getLang, setLang, type Lang, type Texte } from '../i18n/i18n';

export interface Etape {
  message: Texte;
  sombre?: boolean;
  secousse?: boolean;
  pause?: boolean;
  langue?: Lang;
}

export const etapes: Etape[] = [
  {
    secousse: true,
    message: {
      fr: '🌊 Remous sous la Manche : accrochez-vous !',
      en: '🌊 Rough water in the Channel: hold on!',
    },
  },
  {
    sombre: true,
    message: {
      fr: '🌑 Passage dans le tunnel : l’écran passe en mode sombre.',
      en: '🌑 Entering the tunnel: the screen switches to dark mode.',
    },
  },
  {
    sombre: true,
    langue: 'en',
    message: {
      fr: '🇬🇧 Contrôle britannique : le musée passe en anglais.',
      en: '🇬🇧 British border control: the museum is now in English.',
    },
  },
  {
    langue: 'fr',
    message: {
      fr: '🇫🇷 Retour côté français : le musée repasse en français.',
      en: '🇫🇷 Back on the French side: the museum is now in French.',
    },
  },
  {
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

function aller(suivante: number, duree: number): void {
  position = suivante;
  utiliserLangue(etapeCourante()?.langue ?? langueInitiale);
  prevenir();
  if (position < etapes.length - 1) {
    minuteur = window.setTimeout(() => aller(position + 1, duree), duree);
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
  aller(0, duree);
}
