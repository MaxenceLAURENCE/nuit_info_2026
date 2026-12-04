import type { Texte } from '../i18n/i18n';
import donnees from './questions.json';

export type Categorie = 'traversee' | 'reussite' | 'futur';

export interface Question {
  categorie: Categorie;
  question: Texte;
  choix: Texte[];
  bonne: number;
  explication: Texte;
}

// Les questions sont des données : on les relit sans toucher au code.
export const questions = donnees as Question[];
