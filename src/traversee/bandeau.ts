import { t } from '../i18n/i18n';
import { evenementCourant } from './evenements';

export function startBandeau(win: Window, bandeau: HTMLElement): void {
  const doc = win.document;
  const message = doc.createElement('p');
  message.setAttribute('role', 'status');
  bandeau.replaceChildren(message);

  const afficher = (): void => {
    const evenement = evenementCourant();
    message.textContent = evenement ? t(evenement.message) : '';
    doc.body.classList.toggle('tunnel', Boolean(evenement?.ombre));
    doc.body.classList.toggle('remous', Boolean(evenement?.secousse));
  };

  win.addEventListener('traverseechange', afficher);
  win.addEventListener('langchange', afficher);
  afficher();
}
