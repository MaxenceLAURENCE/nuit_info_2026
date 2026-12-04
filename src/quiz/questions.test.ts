import { describe, expect, it } from 'vitest';
import { questions } from './questions';

describe('questions', () => {
  it('ont chacune une bonne réponse parmi les choix, dans les deux langues', () => {
    for (const { question, choix, bonne, explication } of questions) {
      expect(choix[bonne]).toBeDefined();
      for (const texte of [question, explication, ...choix]) {
        expect(texte.fr).not.toBe('');
        expect(texte.en).not.toBe('');
      }
    }
  });

  it('sont vingt, toutes différentes', () => {
    expect(new Set(questions.map((q) => q.question.fr)).size).toBe(20);
  });

  it('couvrent la traversée, le réel et le futur', () => {
    expect(new Set(questions.map((q) => q.categorie))).toEqual(
      new Set(['traversee', 'reussite', 'futur']),
    );
  });
});
