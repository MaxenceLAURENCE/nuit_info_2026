import type { Page } from './dom';

export type Routes = Record<string, Page> & { '/': Page };

export function resolveRoute(hash: string, routes: Routes): string {
  const path = hash.replace(/^#/, '');
  return Object.hasOwn(routes, path) ? path : '/';
}

export function startRouter(win: Window, container: HTMLElement, routes: Routes): () => void {
  const render = (): void => {
    const path = resolveRoute(win.location.hash, routes);
    (routes[path] as Page)(container);

    for (const link of win.document.querySelectorAll('nav a')) {
      if (link.getAttribute('href') === `#${path}`) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  win.addEventListener('hashchange', render);
  render();
  return render;
}
