import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setLang } from '../i18n/i18n';
import { arreter, evenementCourant, surprendre } from '../traversee/evenements';
import { creerPause, tirer } from './pause';
import { questions } from './questions';

function pauseEnFamille(): void {
  while (!evenementCourant()?.pause) {
    arreter();
    surprendre();
  }
}

describe('pause en famille dans le musée', () => {
  let pause: HTMLElement;
  const choix = () => [...pause.querySelectorAll<HTMLButtonElement>('.quiz-choix button')];
  const question = () => questions.find((q) => q.question.fr === pause.querySelector('h3')?.textContent);

  beforeEach(() => {
    localStorage.clear();
    arreter();
    pause = creerPause(document);
    document.body.replaceChildren(pause);
  });

  afterEach(arreter);

  it('pose toutes les questions avant d’en répéter une', () => {
    const tirees = new Set(questions.map(() => tirer()));
    expect(tirees.size).toBe(questions.length);
    expect(questions).toContain(tirer(() => 0));
  });

  it('reste fermée en dehors de la pause', () => {
    expect(pause.hidden).toBe(true);
    while (!evenementCourant()?.secousse) {
      arreter();
      surprendre();
    }
    expect(pause.hidden).toBe(true);
  });

  it('pose une question, explique la réponse, puis rend la visite', () => {
    pauseEnFamille();
    expect(pause.hidden).toBe(false);
    expect(document.activeElement).toBe(choix()[0]);
    const posee = question();
    expect(posee).toBeDefined();
    expect(choix()).toHaveLength(posee?.choix.length as number);

    choix()[posee?.bonne as number]?.click();
    expect(pause.querySelector('[role=status]')?.textContent).toContain('Bravo');
    expect(choix().every((b) => b.disabled)).toBe(true);
    expect(choix()[posee?.bonne as number]?.className).toBe('juste');
    const reprendre = pause.querySelector<HTMLButtonElement>('.reprendre') as HTMLButtonElement;
    expect(document.activeElement).toBe(reprendre);

    reprendre.click();
    expect(evenementCourant()).toBeUndefined();
    expect(pause.hidden).toBe(true);
  });

  it('montre l’erreur et la bonne réponse', () => {
    pauseEnFamille();
    const bonne = question()?.bonne as number;
    const fausse = (bonne + 1) % choix().length;

    choix()[fausse]?.click();

    expect(pause.textContent).toContain('Raté');
    expect(choix()[fausse]?.className).toBe('faux');
    expect(choix()[fausse]?.textContent).toContain('❌');
    expect(choix()[bonne]?.textContent).toContain('✅');
  });

  it('garde la question et la réponse quand la langue change', () => {
    pauseEnFamille();
    const posee = question();
    choix()[0]?.click();

    setLang('en');
    const suivante = creerPause(document);

    expect(suivante.querySelector('h3')?.textContent).toBe(posee?.question.en);
    expect(suivante.querySelector('.reprendre')?.textContent).toBe('Back to the visit');
  });
});
