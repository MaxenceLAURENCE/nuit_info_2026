import type { Texte } from '../i18n/i18n';

export const DEBUT = 2006;
export const FIN = 2046;
export const AUJOURDHUI = 2026;

export interface Jalon {
  annee: number;
  titre: Texte;
  texte: Texte;
}

// Jusqu’à 2026 : des faits réels. Ensuite : des souvenirs imaginés du futur.
export const jalons: Jalon[] = [
  {
    annee: 2006,
    titre: { fr: 'Poussières de comète', en: 'Comet dust' },
    texte: {
      fr: 'La sonde Stardust rapporte sur Terre des grains d’une comète.',
      en: 'The Stardust probe brings grains from a comet back to Earth.',
    },
  },
  {
    annee: 2008,
    titre: { fr: 'Le LHC démarre', en: 'The LHC starts' },
    texte: {
      fr: 'Le plus grand accélérateur de particules du monde reçoit son premier faisceau.',
      en: 'The world’s largest particle accelerator gets its first beam.',
    },
  },
  {
    annee: 2012,
    titre: { fr: 'Boson de Higgs', en: 'Higgs boson' },
    texte: {
      fr: 'Le CERN découvre une particule prédite depuis près de 50 ans.',
      en: 'CERN finds a particle predicted almost 50 years earlier.',
    },
  },
  {
    annee: 2014,
    titre: { fr: 'Sur une comète', en: 'On a comet' },
    texte: {
      fr: 'Le robot Philae réussit le premier atterrissage en douceur sur une comète.',
      en: 'The Philae lander makes the first soft landing on a comet.',
    },
  },
  {
    annee: 2015,
    titre: { fr: 'Accord de Paris', en: 'Paris Agreement' },
    texte: {
      fr: 'Les pays s’engagent ensemble à limiter le réchauffement climatique.',
      en: 'Countries commit together to limiting global warming.',
    },
  },
  {
    annee: 2019,
    titre: { fr: 'Image d’un trou noir', en: 'A black hole seen' },
    texte: {
      fr: 'Des radiotélescopes du monde entier obtiennent la toute première image.',
      en: 'Radio telescopes around the world capture the very first image.',
    },
  },
  {
    annee: 2020,
    titre: { fr: 'Afrique sans polio', en: 'Polio-free Africa' },
    texte: {
      fr: 'La poliomyélite sauvage est déclarée éliminée du continent africain.',
      en: 'Wild polio is declared eliminated from the African continent.',
    },
  },
  {
    annee: 2021,
    titre: { fr: 'Télescope James Webb', en: 'James Webb telescope' },
    texte: {
      fr: 'Un observatoire géant part regarder les premières galaxies.',
      en: 'A giant observatory leaves to look at the first galaxies.',
    },
  },
  {
    annee: 2023,
    titre: { fr: 'Les gènes réparés', en: 'Repairing genes' },
    texte: {
      fr: 'Un premier traitement utilisant les « ciseaux » CRISPR est autorisé.',
      en: 'The first treatment using CRISPR “gene scissors” is approved.',
    },
  },
  {
    annee: 2026,
    titre: { fr: 'La haute mer protégée', en: 'High seas protected' },
    texte: {
      fr: 'Un traité pour protéger la vie en haute mer entre en vigueur.',
      en: 'A treaty to protect life in the high seas comes into force.',
    },
  },
  {
    annee: 2030,
    titre: { fr: 'Personne sans alerte', en: 'A warning for all' },
    texte: {
      fr: 'Chaque village du monde est prévenu avant les tempêtes.',
      en: 'Every village in the world is warned before a storm.',
    },
  },
  {
    annee: 2034,
    titre: { fr: 'Les toits nourriciers', en: 'Roofs that feed' },
    texte: {
      fr: 'Sur les écoles, panneaux solaires et potagers partagent les toits.',
      en: 'On schools, solar panels and vegetable gardens share the roofs.',
    },
  },
  {
    annee: 2038,
    titre: { fr: 'Les villes-forêts', en: 'Forest cities' },
    texte: {
      fr: 'Des arbres dans chaque rue rafraîchissent les étés.',
      en: 'Trees in every street keep summers cool.',
    },
  },
  {
    annee: 2042,
    titre: { fr: 'Méduses-robots', en: 'Robot jellyfish' },
    texte: {
      fr: 'Des robots souples ramassent le plastique des océans sans blesser les poissons.',
      en: 'Soft robots collect ocean plastic without harming fish.',
    },
  },
  {
    annee: 2046,
    titre: { fr: 'Le musée ouvre', en: 'The museum opens' },
    texte: {
      fr: 'L’Humanité raconte quarante ans de réussites. La suite reste à écrire.',
      en: 'Humanity tells forty years of achievements. The rest is yet to be written.',
    },
  },
];
