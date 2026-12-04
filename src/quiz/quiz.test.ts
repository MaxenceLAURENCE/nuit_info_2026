import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setLang } from '../i18n/i18n';
import { recommencer } from './partie';
import { questions } from './questions';
import { renderQuiz } from './quiz';

describe('renderQuiz', () => {
  let container: HTMLElement;
  const choix = () => [...container.querySelectorAll<HTMLButtonElement>('.quiz-choix button')];
  const suite = () => container.querySelector<HTMLButtonElement>('.quiz-suite');
  const texte = (selecteur: string) => container.querySelector(selecteur)?.textContent;
  const bonne = (numero: number) => questions[numero]?.bonne as number;

  beforeEach(() => {
    localStorage.clear();
    recommencer();
    container = document.createElement('div');
    document.body.replaceChildren(container);
    renderQuiz(container);
  });

  afterEach(() => document.body.replaceChildren());

  it('pose la première question', () => {
    expect(texte('h1')).toBe('Pause en famille');
    expect(texte('h2')).toBe(questions[0]?.question.fr);
    expect(choix()).toHaveLength(3);
    expect(suite()).toBeNull();
  });

  it('explique une bonne réponse et place le focus sur la suite', () => {
    choix()[bonne(0)]?.click();

    expect(texte('[role=status]')).toContain('Bravo');
    expect(choix()[bonne(0)]?.textContent).toContain('✅');
    expect(choix()[bonne(0)]?.className).toBe('juste');
    expect(choix().every((b) => b.disabled)).toBe(true);
    expect(document.activeElement).toBe(suite());
  });

  it('montre l’erreur et la bonne réponse', () => {
    const fausse = (bonne(0) + 1) % 3;

    choix()[fausse]?.click();

    expect(texte('[role=status]')).toContain('Raté');
    expect(choix()[fausse]?.textContent).toContain('❌');
    expect(choix()[fausse]?.className).toBe('faux');
    expect(choix()[bonne(0)]?.textContent).toContain('✅');
  });

  it('va jusqu’au score puis permet de rejouer', () => {
    for (let numero = 0; numero < questions.length; numero += 1) {
      choix()[bonne(numero)]?.click();
      suite()?.click();
    }
    expect(texte('h2')).toBe(`Votre score : ${questions.length}/${questions.length}`);
    expect(document.activeElement).toBe(container.querySelector('h2'));

    container.querySelector('button')?.click();
    expect(texte('h2')).toBe(questions[0]?.question.fr);
  });

  it('garde la progression en changeant de langue', () => {
    choix()[bonne(0)]?.click();

    setLang('en');
    renderQuiz(container);

    expect(texte('h2')).toBe(questions[0]?.question.en);
    expect(texte('[role=status]')).toContain('Well done');
  });
});
