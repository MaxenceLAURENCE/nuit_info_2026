import { beforeEach, describe, expect, it } from 'vitest';
import { arreter, evenementCourant, surprendre } from '../traversee/evenements';
import { creerEntree, ressortir } from './entree';

function bouton(entree: HTMLElement, classe: string): HTMLButtonElement {
  return entree.querySelector(`.${classe}`) as HTMLButtonElement;
}

describe('entrée du musée', () => {
  beforeEach(() => {
    localStorage.clear();
    ressortir();
    arreter();
    document.body.replaceChildren();
  });

  it('ouvre les portes avec l’animation', () => {
    const entree = creerEntree(document);
    document.body.append(entree);
    expect(entree.classList.contains('ouverte')).toBe(false);

    bouton(entree, 'pousser').click();

    expect(entree.classList.contains('ouverte')).toBe(true);
    expect(entree.classList.contains('immediate')).toBe(false);
    expect(document.activeElement).toBe(entree);
  });

  it('permet de ressortir devant les portes fermées', () => {
    const entree = creerEntree(document);
    document.body.append(entree);
    bouton(entree, 'pousser').click();
    surprendre();

    bouton(entree, 'sortir').click();
    // Dehors, la traversée ne se fait plus sentir.
    expect(evenementCourant()).toBeUndefined();
    expect(entree.classList.contains('ouverte')).toBe(false);
    expect(document.activeElement).toBe(bouton(entree, 'pousser'));
  });

  it('reste ouverte quand la page est redessinée, dans la nouvelle langue', () => {
    bouton(creerEntree(document), 'pousser').click();
    localStorage.setItem('musee.langue', 'en');

    const entree = creerEntree(document);

    expect(entree.className).toBe('entree ouverte immediate');
    expect(bouton(entree, 'sortir').textContent).toBe('Step outside');
    expect(entree.querySelector('h2')).toBeNull();
    expect(entree.querySelectorAll('a')).toHaveLength(0);
    expect(entree.querySelector('.couloirs')).not.toBeNull();
  });
});
