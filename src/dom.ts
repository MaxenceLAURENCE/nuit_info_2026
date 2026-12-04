import clsx, { type ClassValue } from 'clsx';

export type Page = (container: HTMLElement) => void;

export function renderTitle(container: HTMLElement, text: string): void {
  const title = container.ownerDocument.createElement('h1');
  title.textContent = text;
  container.replaceChildren(title);
}

export function creerElement<K extends keyof HTMLElementTagNameMap>(
  doc: Document,
  balise: K,
  classes: ClassValue,
  texte = '',
): HTMLElementTagNameMap[K] {
  const element = doc.createElement(balise);
  element.className = clsx(classes);
  element.textContent = texte;
  return element;
}
