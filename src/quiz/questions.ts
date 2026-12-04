import type { Texte } from '../i18n/i18n';

export type Categorie = 'traversee' | 'reussite' | 'futur';

export interface Question {
  categorie: Categorie;
  question: Texte;
  choix: Texte[];
  bonne: number;
  explication: Texte;
}

type PaireTexte = [string, string];

const bilingue = ([fr, en]: PaireTexte): Texte => ({ fr, en });

const creerQuestion = (
  categorie: Categorie,
  question: PaireTexte,
  choix: (string | PaireTexte)[],
  bonne: number,
  explication: PaireTexte,
): Question => ({
  categorie,
  question: bilingue(question),
  choix: choix.map((c) => (typeof c === 'string' ? { fr: c, en: c } : bilingue(c))),
  bonne,
  explication: bilingue(explication),
});

export const questions: Question[] = [
  creerQuestion(
    'traversee',
    ['En quelle année le tunnel sous la Manche a-t-il ouvert ?', 'In which year did the Channel Tunnel open?'],
    ['1974', '1994', '2004'],
    1,
    ['Depuis 1994, le tunnel relie la France et le Royaume-Uni.', 'The tunnel has linked France and the United Kingdom since 1994.'],
  ),
  creerQuestion(
    'reussite',
    ['En 2012, quelle particule a été découverte au CERN ?', 'In 2012, which particle was discovered at CERN?'],
    [['Le boson de Higgs', 'The Higgs boson'], ['L’électron', 'The electron'], ['Le photon', 'The photon']],
    0,
    ['Il était prédit depuis près de 50 ans : il aide à comprendre l’origine de la masse.', 'It had been predicted for almost 50 years: it helps explain where mass comes from.'],
  ),
  creerQuestion(
    'reussite',
    ['En 2014, sur quoi le petit robot européen Philae s’est-il posé ?', 'In 2014, what did the small European robot Philae land on?'],
    [['La planète Mars', 'The planet Mars'], ['La Lune', 'The Moon'], ['Une comète', 'A comet']],
    2,
    ['C’était le premier atterrissage en douceur sur une comète, après 10 ans de voyage.', 'It was the first soft landing on a comet, after a 10-year journey.'],
  ),
  creerQuestion(
    'traversee',
    ['Combien de temps dure environ la traversée sous la Manche ?', 'About how long does the crossing under the Channel take?'],
    ['35 minutes', '2 h', '5 h'],
    0,
    ['Environ 35 minutes : le temps d’une visite express du musée !', 'About 35 minutes: just enough for a quick visit of the museum!'],
  ),
  creerQuestion(
    'reussite',
    ['En 2019, de quoi a-t-on publié la toute première image ?', 'In 2019, the very first image of what was published?'],
    [['Un atome d’or', 'A gold atom'], ['Un trou noir', 'A black hole'], ['Le centre de la Terre', 'The centre of the Earth']],
    1,
    ['Des radiotélescopes du monde entier ont travaillé ensemble pour l’obtenir.', 'Radio telescopes all around the world worked together to capture it.'],
  ),
  creerQuestion(
    'reussite',
    ['En 2020, de quelle maladie l’Afrique a-t-elle été déclarée libérée (forme sauvage) ?', 'In 2020, Africa was declared free of which wild disease?'],
    [['La grippe', 'Flu'], ['Le rhume', 'The common cold'], ['La poliomyélite', 'Polio']],
    2,
    ['Des années de vaccination ont protégé des millions d’enfants.', 'Years of vaccination have protected millions of children.'],
  ),
  creerQuestion(
    'futur',
    ['En 2046, qu’est-ce qui a aidé à nettoyer les océans ?', 'In 2046, what helped to clean the oceans?'],
    [['Des flottes de méduses-robots', 'Fleets of robot jellyfish'], ['Un aspirateur géant sur la Lune', 'A giant vacuum cleaner on the Moon'], ['Des mouettes savantes', 'Very clever seagulls']],
    0,
    ['Souvenir du futur : des robots souples ramassent le plastique sans blesser les poissons.', 'Memory from the future: soft robots collect plastic without harming fish.'],
  ),
  creerQuestion(
    'futur',
    ['En 2046, que produisent les toits de beaucoup d’écoles ?', 'In 2046, what do the roofs of many schools produce?'],
    [['De la neige', 'Snow'], ['De l’électricité et des légumes', 'Electricity and vegetables'], ['Des nuages roses', 'Pink clouds']],
    1,
    ['Souvenir du futur : panneaux solaires et potagers partagent les toits.', 'Memory from the future: solar panels and vegetable gardens share the roofs.'],
  ),
];
