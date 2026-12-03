import { t } from '../i18n/i18n';
import { arreter, etapeCourante, etapes, numeroEtape } from './evenements';

export function startBandeau(win: Window, bandeau: HTMLElement): void {
  const doc = win.document;
  const message = doc.createElement('p');
  message.setAttribute('role', 'status');
  const quiz = doc.createElement('a');
  quiz.href = '#/quiz';
  const stop = doc.createElement('button');
  stop.type = 'button';
  stop.addEventListener('click', arreter);
  bandeau.replaceChildren(message, quiz, stop);

  const afficher = (): void => {
    const etape = etapeCourante();
    message.textContent = etape ? `${numeroEtape()}/${etapes.length} · ${t(etape.message)}` : '';
    quiz.textContent = t({ fr: 'Jouer au quiz', en: 'Play the quiz' });
    quiz.hidden = !etape?.pause;
    stop.textContent = t({ fr: 'Arrêter la traversée', en: 'Stop the crossing' });
    stop.hidden = !etape;
    doc.body.classList.toggle('tunnel', Boolean(etape?.sombre));
    doc.body.classList.toggle('remous', Boolean(etape?.secousse));
  };

  win.addEventListener('traverseechange', afficher);
  win.addEventListener('langchange', afficher);
  afficher();
}
