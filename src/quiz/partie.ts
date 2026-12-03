import { questions, type Question } from './questions';

const CLE = 'musee.quiz.meilleur';

let numero = 0;
let reponse: number | undefined;
let score = 0;

export interface Etat {
  numero: number;
  question: Question | undefined;
  reponse: number | undefined;
  score: number;
}

export function etat(): Etat {
  return { numero, question: questions[numero], reponse, score };
}

export function meilleurScore(): number {
  return Number(localStorage.getItem(CLE)) || 0;
}

export function repondre(choix: number): void {
  const question = questions[numero];
  if (!question || reponse !== undefined) {
    return;
  }
  reponse = choix;
  if (choix === question.bonne) {
    score += 1;
  }
}

export function suivante(): void {
  if (reponse === undefined) {
    return;
  }
  numero += 1;
  reponse = undefined;
  if (numero === questions.length && score > meilleurScore()) {
    localStorage.setItem(CLE, String(score));
  }
}

export function recommencer(): void {
  numero = 0;
  reponse = undefined;
  score = 0;
}
