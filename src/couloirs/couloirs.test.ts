import { beforeEach, describe, expect, it } from 'vitest';
import { jalons } from '../frise/jalons';
import { arreter, evenementCourant } from '../traversee/evenements';
import { creerCouloirs, oeuvres, PAS, RECUL, TRAVEES } from './couloirs';

// jsdom ne fait pas de mise en page : le défilement est une simple valeur.
function visiter(): { musee: HTMLElement; galerie: HTMLElement } {
  const musee = creerCouloirs(document);
  const galerie = musee.querySelector<HTMLElement>('.couloirs') as HTMLElement;
  Object.defineProperty(galerie, 'scrollTop', { value: 0, writable: true });
  return { musee, galerie };
}

function marcher(galerie: HTMLElement, travees: number): void {
  galerie.scrollTop = (travees + RECUL) * PAS;
  galerie.dispatchEvent(new Event('scroll'));
}

describe('couloirs du musée', () => {
  beforeEach(() => {
    arreter();
    localStorage.clear();
    document.body.replaceChildren();
  });

  it('accroche toutes les réussites aux murs, la dernière au fond', () => {
    const { musee } = visiter();

    expect(oeuvres.length).toBeGreaterThan(jalons.length * 1.9);
    // Deux œuvres par travée : les murs latéraux en portent un nombre pair.
    expect(Number.isInteger(TRAVEES)).toBe(true);
    const annees = [...musee.querySelectorAll('.oeuvre-annee')].map((e) => Number(e.textContent));
    expect(annees).toEqual(oeuvres.map((oeuvre) => oeuvre.annee));
    expect(musee.querySelector('.fond .oeuvre-annee')?.textContent).toBe('2046');
    expect(musee.querySelector('.fond p')?.textContent).toBe('Fin du musée');
    expect(musee.querySelectorAll('.enseigne')).toHaveLength(3);
  });

  it('fait ressentir la traversée en marchant', () => {
    const { galerie } = visiter();
    marcher(galerie, 0);
    expect(evenementCourant()).toBeUndefined();

    marcher(galerie, 1);
    expect(evenementCourant()).toBeUndefined();
    marcher(galerie, 5);
    expect(evenementCourant()).toBeDefined();
    arreter();
  });

  it('ne montre la description qu’au clic, puis la referme', () => {
    const { musee } = visiter();
    document.body.append(musee);
    const fiche = musee.querySelector<HTMLElement>('.fiche') as HTMLElement;
    const premiere = musee.querySelector<HTMLButtonElement>('.oeuvre') as HTMLButtonElement;
    expect(fiche.hidden).toBe(true);
    expect(musee.textContent).not.toContain(oeuvres[0]?.detail.fr);

    premiere.click();
    expect(fiche.hidden).toBe(false);
    expect(fiche.textContent).toContain(oeuvres[0]?.detail.fr);

    fiche.querySelector('button')?.click();
    expect(fiche.hidden).toBe(true);
    expect(document.activeElement).toBe(premiere);

    premiere.click();
    fiche.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }));
    expect(fiche.hidden).toBe(false);
    fiche.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(fiche.hidden).toBe(true);
  });

  it('ne dessine que les travées proches et s’arrête au mur du fond', () => {
    const { musee, galerie } = visiter();
    const monde = musee.querySelector<HTMLElement>('.monde') as HTMLElement;
    const parois = [...musee.querySelectorAll<HTMLElement>('.paroi.gauche')];
    expect(parois[0]?.style.visibility).toBe('');
    expect(parois.at(-1)?.style.visibility).toBe('hidden');
    const fond = musee.querySelector<HTMLElement>('.fond');
    expect(fond?.style.visibility).toBe('hidden');

    marcher(galerie, 100);

    expect(Number(monde.style.getPropertyValue('--marche'))).toBe(TRAVEES - 1);
    expect(parois[0]?.style.visibility).toBe('hidden');
    expect(parois.at(-1)?.style.visibility).toBe('');
    expect(fond?.style.visibility).toBe('');
  });

  it('marche avec les flèches haut et bas, se tourne avec gauche et droite', () => {
    const { musee, galerie } = visiter();
    const monde = musee.querySelector<HTMLElement>('.monde') as HTMLElement;
    const appuyer = (key: string): boolean => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true });
      galerie.dispatchEvent(event);
      return event.defaultPrevented;
    };

    expect(appuyer('ArrowDown')).toBe(true);
    expect(galerie.scrollTop).toBe(PAS / 2);
    appuyer('ArrowUp');
    expect(galerie.scrollTop).toBe(0);

    expect(appuyer('ArrowRight')).toBe(true);
    expect(monde.style.getPropertyValue('--tour')).toBe('90deg');
    // On se retrouve face à la première paire d’œuvres.
    expect(galerie.scrollTop).toBe(RECUL * PAS);
    appuyer('ArrowLeft');
    expect(monde.style.getPropertyValue('--tour')).toBe('0deg');
    appuyer('ArrowLeft');
    appuyer('ArrowLeft');
    expect(monde.style.getPropertyValue('--tour')).toBe('-90deg');
    appuyer('ArrowRight');

    expect(appuyer('Tab')).toBe(false);
  });

  it('tourne la tête en glissant, sans ouvrir de fiche', () => {
    const { musee, galerie } = visiter();
    const monde = musee.querySelector<HTMLElement>('.monde') as HTMLElement;
    const fiche = musee.querySelector<HTMLElement>('.fiche') as HTMLElement;
    const oeuvre = musee.querySelector<HTMLButtonElement>('.oeuvre') as HTMLButtonElement;
    const pointeur = (type: string, clientX = 0): void => {
      galerie.dispatchEvent(new MouseEvent(type, { clientX, bubbles: true }));
    };
    const angle = (): string => monde.style.getPropertyValue('--tour');

    // Sans appui, ou avec un simple tremblement, on ne tourne pas.
    pointeur('pointermove', 300);
    pointeur('pointerdown', 400);
    pointeur('pointermove', 403);
    pointeur('pointerup');
    expect(angle()).toBe('0deg');

    pointeur('pointerdown', 400);
    pointeur('pointermove', 300);
    expect(angle()).toBe('25deg');
    expect(monde.classList.contains('glisse')).toBe(true);
    pointeur('pointerup');
    oeuvre.click();
    expect(fiche.hidden).toBe(true);
    expect(angle()).toBe('25deg');
    oeuvre.click();
    expect(fiche.hidden).toBe(false);

    // Un grand geste cale le regard face au mur ; un retour presque droit le redresse.
    pointeur('pointerdown', 400);
    pointeur('pointermove', 240);
    pointeur('pointerleave');
    expect(angle()).toBe('90deg');
    pointeur('pointerdown', 400);
    pointeur('pointermove', 740);
    pointeur('pointercancel');
    expect(angle()).toBe('0deg');
  });

  it('garde la place du visiteur et change de langue', async () => {
    const { galerie } = visiter();
    await Promise.resolve();
    marcher(galerie, 2);
    localStorage.setItem('musee.langue', 'en');

    const suivante = visiter();
    await Promise.resolve();

    expect(suivante.galerie.scrollTop).toBe((2 + RECUL) * PAS);
    expect(suivante.musee.querySelector('.fond p')?.textContent).toBe('End of the museum');
  });
});
