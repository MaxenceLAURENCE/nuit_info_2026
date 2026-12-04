import { renderTitle, type Page } from '../dom';
import { t } from '../i18n/i18n';
import { AUJOURDHUI, DEBUT, FIN, jalons, type Jalon } from './jalons';

// La page est redessinée au changement de langue : on garde la place du visiteur.
let position = 0;

// La molette vers le bas avance dans le temps, vers le haut elle recule.
export function defiler(frise: HTMLElement, molette: WheelEvent): void {
  // Ctrl sert au zoom, et un geste horizontal fait déjà défiler la frise.
  if (molette.ctrlKey || Math.abs(molette.deltaX) > Math.abs(molette.deltaY)) {
    return;
  }
  // deltaMode : 0 en pixels, 1 en lignes, 2 en pages.
  const unite = [1, 40, frise.clientWidth][molette.deltaMode] as number;
  const maximum = frise.scrollWidth - frise.clientWidth;
  const cible = Math.min(maximum, Math.max(0, frise.scrollLeft + molette.deltaY * unite));
  // Au bout de la frise, la molette fait de nouveau défiler la page.
  if (Math.abs(cible - frise.scrollLeft) < 1) {
    return;
  }
  molette.preventDefault();
  frise.scrollLeft = cible;
}

function creerJalon(doc: Document, jalon: Jalon, rang: number): HTMLLIElement {
  const element = doc.createElement('li');
  element.className = `jalon ${rang % 2 === 0 ? 'haut' : 'bas'}`;
  element.classList.toggle('futur', jalon.annee > AUJOURDHUI);
  element.style.setProperty('--annee', String(jalon.annee - DEBUT));

  const annee = doc.createElement('time');
  annee.dateTime = String(jalon.annee);
  annee.textContent = String(jalon.annee);
  const titre = doc.createElement('h2');
  titre.textContent = t(jalon.titre);
  const texte = doc.createElement('p');
  texte.textContent = t(jalon.texte);
  element.append(annee, titre, texte);

  if (jalon.annee > AUJOURDHUI) {
    const mention = doc.createElement('small');
    mention.textContent = t({ fr: 'Futur imaginé', en: 'Imagined future' });
    element.append(mention);
  }
  return element;
}

export const renderFrise: Page = (container) => {
  renderTitle(container, t({ fr: 'La frise 2006–2046', en: 'Timeline 2006–2046' }));

  const doc = container.ownerDocument;
  const consigne = doc.createElement('p');
  consigne.textContent = t({
    fr: 'Tournez la molette sur la frise : vers le bas pour avancer dans le temps, vers le haut pour revenir. Au doigt ou au clavier (flèches), cela marche aussi.',
    en: 'Use the mouse wheel on the timeline: scroll down to move forward in time, up to go back. Swiping or the arrow keys work too.',
  });

  const frise = doc.createElement('div');
  frise.className = 'frise';
  frise.tabIndex = 0;
  frise.setAttribute('role', 'region');
  frise.setAttribute('aria-label', t({ fr: 'Frise chronologique', en: 'Timeline' }));

  const piste = doc.createElement('div');
  piste.className = 'frise-piste';
  piste.style.setProperty('--duree', String(FIN - DEBUT));
  piste.style.setProperty('--present', String(AUJOURDHUI - DEBUT));

  const liste = doc.createElement('ol');
  liste.append(...jalons.map((jalon, rang) => creerJalon(doc, jalon, rang)));
  piste.append(liste);
  frise.append(piste);
  container.append(consigne, frise);

  frise.scrollLeft = position;
  frise.addEventListener('scroll', () => {
    position = frise.scrollLeft;
  });
  frise.addEventListener('wheel', (molette) => defiler(frise, molette), { passive: false });
};
