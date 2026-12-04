import type { Texte } from '../i18n/i18n';
import donnees from './jalons.json';

export const DEBUT = 2006;
export const FIN = 2046;
export const AUJOURDHUI = 2026;

export interface Jalon {
  annee: number;
  titre: Texte;
  texte: Texte;
  detail: Texte;
}

// Jusqu’à 2026 : des faits réels. Ensuite : des souvenirs imaginés du futur.
export const jalons: Jalon[] = donnees;
