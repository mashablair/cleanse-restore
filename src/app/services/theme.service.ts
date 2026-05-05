import { Injectable, signal, effect } from '@angular/core';

export type Accent = 'sage' | 'blush' | 'clay' | 'mint';

const STORAGE_KEY = 'cr.accent';
const ACCENTS: Accent[] = ['sage', 'blush', 'clay', 'mint'];

/**
 * Persists the user's accent palette choice. Applies it to <body> via an
 * .accent-{name} class so all CSS tokens swap together.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly accents = ACCENTS;
  readonly accent = signal<Accent>(this.read());

  constructor() {
    effect(() => {
      const value = this.accent();
      const body = document.body;
      ACCENTS.forEach((a) => body.classList.remove(`accent-${a}`));
      body.classList.add(`accent-${value}`);
      try { localStorage.setItem(STORAGE_KEY, value); } catch {}
    });
  }

  setAccent(value: Accent) {
    this.accent.set(value);
  }

  private read(): Accent {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Accent | null;
      if (stored && ACCENTS.includes(stored)) return stored;
    } catch {}
    return 'sage';
  }
}
