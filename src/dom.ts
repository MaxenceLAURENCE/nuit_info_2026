export type Page = (container: HTMLElement) => void;

export function renderTitle(container: HTMLElement, text: string): void {
  const title = container.ownerDocument.createElement('h1');
  title.textContent = text;
  container.replaceChildren(title);
}
