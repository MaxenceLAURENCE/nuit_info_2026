import { t } from '../i18n/i18n';
import { arreter, avancer, etapeCourante, etapes, numeroEtape } from './evenements';

export function startBandeau(win: Window, bandeau: HTMLElement): void {
  const doc = win.document;
  const message = doc.createElement('p');
  message.setAttribute('role', 'status');
  const trajet = doc.createElement('div');
  trajet.className = 'trajet';
  // Décor : le message dit déjà où en est la traversée.
  trajet.setAttribute('aria-hidden', 'true');
  trajet.innerHTML =
    '<span>Calais</span><span class="voie"><span class="train">🚄</span></span><span>Folkestone</span>';
  const train = trajet.querySelector('.train') as HTMLElement;
  const quiz = doc.createElement('a');
  quiz.href = '#/quiz';
  const suivant = doc.createElement('button');
  suivant.type = 'button';
  suivant.className = 'suivant';
  suivant.addEventListener('click', avancer);
  const stop = doc.createElement('button');
  stop.className = 'arret';
  stop.type = 'button';
  stop.addEventListener('click', arreter);
  bandeau.replaceChildren(message, trajet, quiz, suivant, stop);
  let positionTrain = 0;

  const afficher = (): void => {
    const etape = etapeCourante();
    message.textContent = etape ? `${numeroEtape()}/${etapes.length} · ${t(etape.message)}` : '';
    quiz.textContent = t({ fr: 'Jouer au quiz', en: 'Play the quiz' });
    quiz.hidden = !etape?.pause;
    suivant.textContent = t({ fr: 'Événement suivant', en: 'Next event' });
    suivant.hidden = !etape || Boolean(etape.pause);
    trajet.hidden = !etape;
    const cible = etape?.trajet ?? 0;
    if (cible !== positionTrain) {
      // Le train regarde vers l’Angleterre à l’aller, vers la France au retour.
      train.classList.toggle('aller', cible > positionTrain);
      positionTrain = cible;
    }
    train.style.left = `${cible}%`;
    stop.textContent = t({ fr: 'Arrêter la traversée', en: 'Stop the crossing' });
    stop.hidden = !etape;
    doc.body.classList.toggle('tunnel', Boolean(etape?.ombre));
    doc.body.classList.toggle('remous', Boolean(etape?.secousse));
  };

  win.addEventListener('traverseechange', afficher);
  win.addEventListener('langchange', afficher);
  afficher();
}
