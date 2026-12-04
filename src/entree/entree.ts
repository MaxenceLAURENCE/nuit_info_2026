import { creerCouloirs } from '../couloirs/couloirs';
import { t } from '../i18n/i18n';

// Le visiteur déjà entré le reste, même quand la page est redessinée.
let entre = false;

export function ressortir(): void {
  entre = false;
}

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

function photo(doc: Document, description: string): HTMLImageElement {
  const image = doc.createElement('img');
  image.src = 'porte.jpg';
  image.alt = description;
  return image;
}

// Chaque battant montre sa moitié de la porte, découpée dans la même photo.
function battant(doc: Document, cote: 'gauche' | 'droit'): HTMLElement {
  const element = creer(doc, 'div', `battant ${cote}`);
  element.append(photo(doc, ''));
  return element;
}

export function creerEntree(doc: Document): HTMLElement {
  const entree = creer(doc, 'div', 'entree');
  entree.tabIndex = -1;

  const scene = creer(doc, 'div', 'scene');
  const facade = photo(
    doc,
    t({
      fr: 'Façade du musée : de hautes colonnes de pierre encadrent des portes en bois.',
      en: 'Museum front: tall stone columns frame wooden doors.',
    }),
  );
  const passage = creer(doc, 'div', 'passage');
  passage.setAttribute('aria-hidden', 'true');
  passage.append(battant(doc, 'gauche'), battant(doc, 'droit'));
  scene.append(facade, passage);

  const commandes = creer(doc, 'div', 'commandes');
  const pousser = creer(doc, 'button', 'pousser', t({ fr: 'Entrer dans le musée', en: 'Enter the museum' }));
  pousser.type = 'button';
  commandes.append(pousser);

  const interieur = creer(doc, 'div', 'interieur');
  const titre = creer(
    doc,
    'h2',
    '',
    t({ fr: 'Bienvenue au musée', en: 'Welcome to the museum' }),
  );
  const sortir = creer(doc, 'button', 'sortir', t({ fr: 'Ressortir', en: 'Step outside' }));
  sortir.type = 'button';
  const accueil = creer(doc, 'div', 'seuil');
  const aide = creer(
    doc,
    'p',
    'aide',
    t({
      fr: 'Molette : avancer · Glisser : tourner la tête · Clic sur une œuvre : son histoire',
      en: 'Wheel: walk · Drag: look around · Click a work: read its story',
    }),
  );
  accueil.append(titre, aide, sortir);
  interieur.append(accueil, creerCouloirs(doc));

  entree.append(scene, commandes, interieur);
  // Déjà entré : on affiche l’intérieur sans rejouer l’animation.
  entree.classList.toggle('ouverte', entre);
  entree.classList.toggle('immediate', entre);

  pousser.addEventListener('click', () => {
    entre = true;
    entree.classList.add('ouverte');
    entree.focus({ preventScroll: true });
    // Absent de certains environnements de test.
    entree.scrollIntoView?.({ behavior: 'smooth' });
  });
  sortir.addEventListener('click', () => {
    ressortir();
    entree.classList.remove('ouverte', 'immediate');
    pousser.focus();
  });
  return entree;
}
