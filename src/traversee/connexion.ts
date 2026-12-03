import { t, type Texte } from '../i18n/i18n';

type Etat = 'offline' | 'restored';

const messages: Record<Etat, Texte> = {
  offline: {
    fr: '⚓ Vous êtes hors connexion : le musée reste disponible.',
    en: '⚓ You are offline: the museum is still available.',
  },
  restored: { fr: '✅ Connexion rétablie.', en: '✅ You are back online.' },
};

export function startConnectionStatus(win: Window, banner: HTMLElement, delay = 4000): void {
  let etat: Etat | null = win.navigator.onLine ? null : 'offline';
  let timer: number | undefined;

  const show = (): void => {
    banner.textContent = etat ? t(messages[etat]) : '';
    banner.dataset.etat = etat ?? '';
  };

  win.addEventListener('offline', () => {
    win.clearTimeout(timer);
    etat = 'offline';
    show();
  });
  win.addEventListener('online', () => {
    etat = 'restored';
    show();
    timer = win.setTimeout(() => {
      etat = null;
      show();
    }, delay);
  });
  win.addEventListener('langchange', show);
  show();
}
