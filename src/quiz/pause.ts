import { t, type Texte } from '../i18n/i18n';
import { arreter, evenementCourant } from '../traversee/evenements';
import { questions, type Categorie, type Question } from './questions';

const categories: Record<Categorie, Texte> = {
  traversee: { fr: '🚆 La traversée', en: '🚆 The crossing' },
  reussite: { fr: '🏆 Réussite réelle', en: '🏆 Real achievement' },
  futur: { fr: '🔮 Futur imaginé', en: '🔮 Imagined future' },
};

// Toutes les questions passent avant qu’une revienne.
let restantes: Question[] = [];
// La question posée survit au changement de langue, qui redessine la page.
let posee: { question: Question; reponse?: number } | undefined;
let panneau: HTMLElement | undefined;
let ecoute = false;

export function tirer(hasard = Math.random): Question {
  if (restantes.length === 0) {
    restantes = [...questions];
  }
  return restantes.splice(Math.floor(hasard() * restantes.length), 1)[0] as Question;
}

function creer<K extends keyof HTMLElementTagNameMap>(
  doc: Document,
  balise: K,
  classe: string,
  texte: string,
): HTMLElementTagNameMap[K] {
  const element = doc.createElement(balise);
  element.className = classe;
  element.textContent = texte;
  return element;
}

function bouton(doc: Document, classe: string, texte: string, action: () => void): HTMLButtonElement {
  const element = creer(doc, 'button', classe, texte);
  element.type = 'button';
  element.addEventListener('click', action);
  return element;
}

function dessiner(cadre: HTMLElement, pose: NonNullable<typeof posee>): void {
  const doc = cadre.ownerDocument;
  const { question, reponse } = pose;
  const repondu = reponse !== undefined;

  const choix = creer(doc, 'div', 'quiz-choix', '');
  question.choix.forEach((texte, index) => {
    const juste = repondu && index === question.bonne;
    const faux = !juste && index === reponse;
    const marque = juste ? '✅ ' : faux ? '❌ ' : '';
    const option = bouton(doc, juste ? 'juste' : faux ? 'faux' : '', marque + t(texte), () => {
      pose.reponse = index;
      dessiner(cadre, pose);
      cadre.querySelector<HTMLElement>('.reprendre')?.focus({ preventScroll: true });
    });
    option.disabled = repondu;
    choix.append(option);
  });

  cadre.setAttribute('aria-label', t({ fr: 'Pause en famille', en: 'Family break' }));
  cadre.replaceChildren(
    creer(doc, 'p', 'pause-repere', `${t({ fr: 'Pause en famille', en: 'Family break' })} · ${t(categories[question.categorie])}`),
    creer(doc, 'h3', '', t(question.question)),
    choix,
  );
  if (!repondu) {
    return;
  }
  const verdict =
    reponse === question.bonne ? t({ fr: 'Bravo !', en: 'Well done!' }) : t({ fr: 'Raté !', en: 'Not quite!' });
  const explication = creer(doc, 'p', 'pause-explication', `${verdict} ${t(question.explication)}`);
  explication.setAttribute('role', 'status');
  // Répondre suffit : la visite reprend, et la traversée avec elle.
  cadre.append(explication, bouton(doc, 'reprendre', t({ fr: 'Reprendre la visite', en: 'Back to the visit' }), arreter));
}

// N’est appelée qu’une fois un panneau créé.
function afficher(): void {
  const cadre = panneau as HTMLElement;
  if (!evenementCourant()?.pause) {
    posee = undefined;
    cadre.hidden = true;
    return;
  }
  const nouvelle = !posee;
  posee ??= { question: tirer() };
  dessiner(cadre, posee);
  cadre.hidden = false;
  if (nouvelle) {
    cadre.querySelector('button')?.focus({ preventScroll: true });
  }
}

// À la pause en famille, une question du quiz s’ouvre dans la visite : on y répond pour continuer.
export function creerPause(doc: Document): HTMLElement {
  panneau = creer(doc, 'div', 'pause', '');
  panneau.setAttribute('role', 'dialog');
  panneau.hidden = true;
  if (!ecoute) {
    ecoute = true;
    window.addEventListener('traverseechange', afficher);
  }
  afficher();
  return panneau;
}
