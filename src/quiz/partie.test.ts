import { beforeEach, describe, expect, it } from 'vitest';
import { etat, meilleurScore, recommencer, repondre, suivante } from './partie';
import { questions } from './questions';

function jouer(juste: boolean): void {
  recommencer();
  for (const { bonne } of questions) {
    repondre(juste ? bonne : (bonne + 1) % 3);
    suivante();
  }
}

describe('partie', () => {
  beforeEach(() => {
    localStorage.clear();
    recommencer();
  });

  it('compte une seule réponse par question', () => {
    const bonne = questions[0]?.bonne as number;

    repondre(bonne);
    repondre(bonne);

    expect(etat().score).toBe(1);
  });

  it('n’avance pas sans réponse', () => {
    suivante();

    expect(etat().numero).toBe(0);
  });

  it('garde le meilleur score', () => {
    jouer(true);
    expect(etat().question).toBeUndefined();
    expect(meilleurScore()).toBe(questions.length);

    jouer(false);
    expect(etat().score).toBe(0);
    expect(meilleurScore()).toBe(questions.length);
  });

  it('ignore une réponse après la fin', () => {
    jouer(true);

    repondre(0);

    expect(etat().reponse).toBeUndefined();
  });
});
