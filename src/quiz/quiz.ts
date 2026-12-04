import { renderTitle, type Page } from '../dom';
import { t, type Texte } from '../i18n/i18n';
import { etat, meilleurScore, recommencer, repondre, suivante } from './partie';
import { questions, type Categorie, type Question } from './questions';

const categories: Record<Categorie, Texte> = {
  traversee: { fr: '🚆 La traversée', en: '🚆 The crossing' },
  reussite: { fr: '🏆 Réussite réelle', en: '🏆 Real achievement' },
  futur: { fr: '🔮 Futur imaginé', en: '🔮 Imagined future' },
};

function creer<K extends keyof HTMLElementTagNameMap>(
  doc: Document,
  balise: K,
  texte: string,
): HTMLElementTagNameMap[K] {
  const element = doc.createElement(balise);
  element.textContent = texte;
  return element;
}

function bouton(doc: Document, texte: string, action: () => void): HTMLButtonElement {
  const element = creer(doc, 'button', texte);
  element.type = 'button';
  element.addEventListener('click', action);
  return element;
}

function afficherFin(container: HTMLElement): void {
  const doc = container.ownerDocument;
  const { score } = etat();
  const resultat = creer(
    doc,
    'h2',
    t({
      fr: `Votre score : ${score}/${questions.length}`,
      en: `Your score: ${score}/${questions.length}`,
    }),
  );
  resultat.tabIndex = -1;
  const record = creer(
    doc,
    'p',
    t({ fr: `Meilleur score : ${meilleurScore()}`, en: `Best score: ${meilleurScore()}` }),
  );
  const rejouer = bouton(doc, t({ fr: 'Rejouer', en: 'Play again' }), () => {
    recommencer();
    renderQuiz(container);
    container.querySelector('h2')?.focus();
  });
  container.append(resultat, record, rejouer);
}

function afficherQuestion(container: HTMLElement, question: Question): void {
  const doc = container.ownerDocument;
  const { numero, reponse } = etat();
  const repondu = reponse !== undefined;

  const repere = creer(
    doc,
    'p',
    `Question ${numero + 1}/${questions.length} · ${t(categories[question.categorie])}`,
  );
  const titre = creer(doc, 'h2', t(question.question));
  titre.tabIndex = -1;

  const choix = doc.createElement('div');
  choix.className = 'quiz-choix';
  question.choix.forEach((texte, index) => {
    let marque = '';
    let etatReponse = '';
    if (repondu && index === question.bonne) {
      marque = '✅ ';
      etatReponse = 'juste';
    } else if (index === reponse) {
      marque = '❌ ';
      etatReponse = 'faux';
    }
    const option = bouton(doc, marque + t(texte), () => {
      repondre(index);
      renderQuiz(container);
      container.querySelector<HTMLElement>('.quiz-suite')?.focus();
    });
    option.disabled = repondu;
    option.className = etatReponse;
    choix.append(option);
  });
  container.append(repere, titre, choix);

  if (!repondu) {
    return;
  }

  const verdict =
    reponse === question.bonne
      ? t({ fr: 'Bravo !', en: 'Well done!' })
      : t({ fr: 'Raté !', en: 'Not quite!' });
  const explication = creer(doc, 'p', `${verdict} ${t(question.explication)}`);
  explication.id = 'quiz-explication';
  explication.setAttribute('role', 'status');

  const libelle =
    numero + 1 < questions.length
      ? t({ fr: 'Question suivante', en: 'Next question' })
      : t({ fr: 'Voir mon score', en: 'See my score' });
  const suite = bouton(doc, libelle, () => {
    suivante();
    renderQuiz(container);
    container.querySelector('h2')?.focus();
  });
  suite.className = 'quiz-suite';
  suite.setAttribute('aria-describedby', explication.id);
  container.append(explication, suite);
}

export const renderQuiz: Page = (container) => {
  renderTitle(container, t({ fr: 'Pause en famille', en: 'Family Break' }));

  const { question } = etat();
  if (question) {
    afficherQuestion(container, question);
  } else {
    afficherFin(container);
  }
};
