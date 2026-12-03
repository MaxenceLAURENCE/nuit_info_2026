import type { Texte } from '../i18n/i18n';

export type Categorie = 'traversee' | 'reussite' | 'futur';

export interface Question {
  categorie: Categorie;
  question: Texte;
  choix: Texte[];
  bonne: number;
  explication: Texte;
}

const identique = (texte: string): Texte => ({ fr: texte, en: texte });

export const questions: Question[] = [
  {
    categorie: 'traversee',
    question: {
      fr: 'En quelle année le tunnel sous la Manche a-t-il ouvert ?',
      en: 'In which year did the Channel Tunnel open?',
    },
    choix: [identique('1974'), identique('1994'), identique('2004')],
    bonne: 1,
    explication: {
      fr: 'Depuis 1994, le tunnel relie la France et le Royaume-Uni.',
      en: 'The tunnel has linked France and the United Kingdom since 1994.',
    },
  },
  {
    categorie: 'reussite',
    question: {
      fr: 'En 2012, quelle particule a été découverte au CERN ?',
      en: 'In 2012, which particle was discovered at CERN?',
    },
    choix: [
      { fr: 'Le boson de Higgs', en: 'The Higgs boson' },
      { fr: 'L’électron', en: 'The electron' },
      { fr: 'Le photon', en: 'The photon' },
    ],
    bonne: 0,
    explication: {
      fr: 'Il était prédit depuis près de 50 ans : il aide à comprendre l’origine de la masse.',
      en: 'It had been predicted for almost 50 years: it helps explain where mass comes from.',
    },
  },
  {
    categorie: 'reussite',
    question: {
      fr: 'En 2014, sur quoi le petit robot européen Philae s’est-il posé ?',
      en: 'In 2014, what did the small European robot Philae land on?',
    },
    choix: [
      { fr: 'La planète Mars', en: 'The planet Mars' },
      { fr: 'La Lune', en: 'The Moon' },
      { fr: 'Une comète', en: 'A comet' },
    ],
    bonne: 2,
    explication: {
      fr: 'C’était le premier atterrissage en douceur sur une comète, après 10 ans de voyage.',
      en: 'It was the first soft landing on a comet, after a 10-year journey.',
    },
  },
  {
    categorie: 'traversee',
    question: {
      fr: 'Combien de temps dure environ la traversée sous la Manche ?',
      en: 'About how long does the crossing under the Channel take?',
    },
    choix: [identique('35 minutes'), identique('2 h'), identique('5 h')],
    bonne: 0,
    explication: {
      fr: 'Environ 35 minutes : le temps d’une visite express du musée !',
      en: 'About 35 minutes: just enough for a quick visit of the museum!',
    },
  },
  {
    categorie: 'reussite',
    question: {
      fr: 'En 2019, de quoi a-t-on publié la toute première image ?',
      en: 'In 2019, the very first image of what was published?',
    },
    choix: [
      { fr: 'Un atome d’or', en: 'A gold atom' },
      { fr: 'Un trou noir', en: 'A black hole' },
      { fr: 'Le centre de la Terre', en: 'The centre of the Earth' },
    ],
    bonne: 1,
    explication: {
      fr: 'Des radiotélescopes du monde entier ont travaillé ensemble pour l’obtenir.',
      en: 'Radio telescopes all around the world worked together to capture it.',
    },
  },
  {
    categorie: 'reussite',
    question: {
      fr: 'En 2020, de quelle maladie l’Afrique a-t-elle été déclarée libérée (forme sauvage) ?',
      en: 'In 2020, Africa was declared free of which wild disease?',
    },
    choix: [
      { fr: 'La grippe', en: 'Flu' },
      { fr: 'Le rhume', en: 'The common cold' },
      { fr: 'La poliomyélite', en: 'Polio' },
    ],
    bonne: 2,
    explication: {
      fr: 'Des années de vaccination ont protégé des millions d’enfants.',
      en: 'Years of vaccination have protected millions of children.',
    },
  },
  {
    categorie: 'futur',
    question: {
      fr: 'En 2046, qu’est-ce qui a aidé à nettoyer les océans ?',
      en: 'In 2046, what helped to clean the oceans?',
    },
    choix: [
      { fr: 'Des flottes de méduses-robots', en: 'Fleets of robot jellyfish' },
      { fr: 'Un aspirateur géant sur la Lune', en: 'A giant vacuum cleaner on the Moon' },
      { fr: 'Des mouettes savantes', en: 'Very clever seagulls' },
    ],
    bonne: 0,
    explication: {
      fr: 'Souvenir du futur : des robots souples ramassent le plastique sans blesser les poissons.',
      en: 'Memory from the future: soft robots collect plastic without harming fish.',
    },
  },
  {
    categorie: 'futur',
    question: {
      fr: 'En 2046, que produisent les toits de beaucoup d’écoles ?',
      en: 'In 2046, what do the roofs of many schools produce?',
    },
    choix: [
      { fr: 'De la neige', en: 'Snow' },
      { fr: 'De l’électricité et des légumes', en: 'Electricity and vegetables' },
      { fr: 'Des nuages roses', en: 'Pink clouds' },
    ],
    bonne: 1,
    explication: {
      fr: 'Souvenir du futur : panneaux solaires et potagers partagent les toits.',
      en: 'Memory from the future: solar panels and vegetable gardens share the roofs.',
    },
  },
];
