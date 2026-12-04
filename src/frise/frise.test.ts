import { beforeEach, describe, expect, it } from 'vitest';
import { defiler, renderFrise } from './frise';
import { DEBUT, FIN, jalons } from './jalons';

// jsdom ne calcule pas la mise en page : on fixe les dimensions à la main.
function friseDe(scrollLeft: number): HTMLElement {
  const frise = document.createElement('div');
  Object.defineProperties(frise, {
    scrollWidth: { value: 3000 },
    clientWidth: { value: 1000 },
    scrollLeft: { value: scrollLeft, writable: true },
  });
  return frise;
}

function molette(options: WheelEventInit): WheelEvent {
  return new WheelEvent('wheel', { cancelable: true, ...options });
}

describe('renderFrise', () => {
  beforeEach(() => localStorage.clear());

  it('place les réussites de 2006 à 2046 dans l’ordre', () => {
    const container = document.createElement('div');

    renderFrise(container);

    const annees = [...container.querySelectorAll('time')].map((time) => Number(time.dateTime));
    expect(annees).toEqual(jalons.map((jalon) => jalon.annee));
    expect(annees).toEqual([...annees].sort((a, b) => a - b));
    expect(annees[0]).toBe(DEBUT);
    expect(annees.at(-1)).toBe(FIN);
    expect(container.querySelector('h1')?.className).toBe('invisible');
  });

  it('signale ce qui est imaginé après aujourd’hui', () => {
    localStorage.setItem('musee.langue', 'en');
    const container = document.createElement('div');

    renderFrise(container);

    const futurs = container.querySelectorAll('.jalon.futur');
    expect(futurs).toHaveLength(jalons.filter((jalon) => jalon.annee > 2026).length);
    expect(futurs[0]?.textContent).toContain('Imagined future');
    expect(container.querySelector('.jalon')?.textContent).not.toContain('Imagined future');
  });

  it('suit la molette et retrouve sa place après un nouveau dessin', () => {
    const container = document.createElement('div');
    renderFrise(container);
    const frise = container.querySelector('.frise') as HTMLElement;
    Object.defineProperties(frise, {
      scrollWidth: { value: 3000 },
      clientWidth: { value: 1000 },
      scrollLeft: { value: 0, writable: true },
    });

    frise.dispatchEvent(molette({ deltaY: 120 }));
    expect(frise.scrollLeft).toBe(120);
    frise.dispatchEvent(new Event('scroll'));

    renderFrise(container);
    expect(container.querySelector('.frise')?.scrollLeft).toBe(120);
  });
});

describe('defiler', () => {
  it('avance vers le bas et recule vers le haut', () => {
    const frise = friseDe(500);

    defiler(frise, molette({ deltaY: 100 }));
    expect(frise.scrollLeft).toBe(600);

    defiler(frise, molette({ deltaY: -250 }));
    expect(frise.scrollLeft).toBe(350);
  });

  it('convertit les lignes et les pages en pixels', () => {
    const frise = friseDe(0);

    defiler(frise, molette({ deltaY: 3, deltaMode: 1 }));
    expect(frise.scrollLeft).toBe(120);

    defiler(frise, molette({ deltaY: 1, deltaMode: 2 }));
    expect(frise.scrollLeft).toBe(1120);
  });

  it('laisse la page défiler aux deux bouts', () => {
    for (const [depart, deltaY] of [
      [0, -100],
      [2000, 100],
    ] as const) {
      const frise = friseDe(depart);
      const geste = molette({ deltaY });

      defiler(frise, geste);

      expect(geste.defaultPrevented).toBe(false);
      expect(frise.scrollLeft).toBe(depart);
    }
  });

  it('ne gêne ni le zoom ni le défilement horizontal', () => {
    const frise = friseDe(500);

    defiler(frise, molette({ deltaY: 100, ctrlKey: true }));
    defiler(frise, molette({ deltaX: 100, deltaY: 10 }));

    expect(frise.scrollLeft).toBe(500);
  });
});
