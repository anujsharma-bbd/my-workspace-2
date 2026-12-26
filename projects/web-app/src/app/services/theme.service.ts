import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

export type ThemeId = 'light' | 'dark' | 'emerald' | 'sunset';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  mode: 'light' | 'dark';
  swatch: string;
  accent: string;
}

export const THEME_OPTIONS: readonly ThemeOption[] = [
  { id: 'light', label: 'Ocean Light', mode: 'light', swatch: '#1e3a8a', accent: '#1d4ed8' },
  { id: 'dark', label: 'Midnight Dark', mode: 'dark', swatch: '#0f172a', accent: '#38bdf8' },
  { id: 'emerald', label: 'Emerald Studio', mode: 'light', swatch: '#065f46', accent: '#059669' },
  { id: 'sunset', label: 'Sunset Noir', mode: 'dark', swatch: '#7c2d12', accent: '#f59e0b' },
];

const STORAGE_KEY = 'camerastore-theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  readonly themes = THEME_OPTIONS;

  private readonly activeThemeIdSignal = signal<ThemeId>('light');
  private lastLightTheme: ThemeId = 'light';
  private lastDarkTheme: ThemeId = 'dark';

  readonly activeThemeId = this.activeThemeIdSignal.asReadonly();
  readonly activeTheme = computed(
    () => this.themes.find((t) => t.id === this.activeThemeIdSignal()) ?? this.themes[0]
  );
  readonly isDark = computed(() => this.activeTheme().mode === 'dark');

  constructor() {
    const initial = this.loadSavedTheme();
    this.applyTheme(initial, false);
  }

  setTheme(id: ThemeId): void {
    this.applyTheme(id, true);
  }

  toggleTheme(): void {
    const nextTheme = this.isDark() ? this.lastLightTheme : this.lastDarkTheme;
    this.applyTheme(nextTheme, true);
  }

  private applyTheme(id: ThemeId, persist: boolean): void {
    const option = this.themes.find((t) => t.id === id) ?? this.themes[0];
    this.activeThemeIdSignal.set(option.id);

    if (option.mode === 'dark') {
      this.lastDarkTheme = option.id;
    } else {
      this.lastLightTheme = option.id;
    }

    const root = this.document.documentElement;
    if (root) {
      root.setAttribute('data-app-theme', option.id);
      root.setAttribute('data-bs-theme', option.mode);
    }

    if (persist && isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem(STORAGE_KEY, option.id);
      } catch {
        // Ignore storage errors (e.g. private browsing restrictions)
      }
    }
  }

  private loadSavedTheme(): ThemeId {
    if (!isPlatformBrowser(this.platformId)) {
      return 'light';
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemeId | null;
      if (saved && this.themes.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'light';
  }
}
