import { beforeEach, describe, expect, it } from 'vitest';
import { creerEntree, ressortir } from './entree';

function bouton(entree: HTMLElement, classe: string): HTMLButtonElement {
  return entree.querySelector(`.${classe}`) as HTMLButtonElement;
}

describe('entrée du musée', () => {
  beforeEach(() => {
    localStorage.clear();
    ressortir();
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

    bouton(entree, 'sortir').click();
    expect(entree.classList.contains('ouverte')).toBe(false);
    expect(document.activeElement).toBe(bouton(entree, 'pousser'));
  });

  it('reste ouverte quand la page est redessinée, dans la nouvelle langue', () => {
    bouton(creerEntree(document), 'pousser').click();
    localStorage.setItem('musee.langue', 'en');

    const entree = creerEntree(document);

    expect(entree.className).toBe('entree ouverte immediate');
    expect(entree.querySelector('h2')?.textContent).toBe('Welcome to the museum');
    expect([...entree.querySelectorAll('a')].map((lien) => lien.getAttribute('href'))).toEqual([
      '#/frise',
      '#/salles',
      '#/visite',
      '#/quiz',
    ]);
  });
});
