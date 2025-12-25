
import { User, AudioPreference, Theme, Language } from '../definitions';

const APP_KEYS = {
  USER: 'h-hub-user',
  MY_LIST: 'h-hub-mylist',
  THEME: 'h-hub-theme',
  LANG: 'h-hub-lang',
  AUDIO_PREFS: 'h-hub-audio-prefs'
};

const networkSimulation = (ms: number) => new Promise(res => setTimeout(res, ms));

export class LocalDatabase {
  static async fetchUser(): Promise<User | null> {
    const data = localStorage.getItem(APP_KEYS.USER);
    try { return data ? JSON.parse(data) : null; } catch { return null; }
  }

  static async syncUser(user: User | null): Promise<void> {
    if (user) {
      localStorage.setItem(APP_KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(APP_KEYS.USER);
    }
  }

  static async fetchMyList(): Promise<string[]> {
    const data = localStorage.getItem(APP_KEYS.MY_LIST);
    try { return data ? JSON.parse(data) : []; } catch { return []; }
  }

  static async syncMyList(list: string[]): Promise<void> {
    localStorage.setItem(APP_KEYS.MY_LIST, JSON.stringify(list));
  }

  static async fetchTheme(): Promise<Theme> {
    return (localStorage.getItem(APP_KEYS.THEME) as Theme) || 'dark';
  }

  static async syncTheme(theme: Theme): Promise<void> {
    localStorage.setItem(APP_KEYS.THEME, theme);
  }

  static async fetchLang(): Promise<Language> {
    return (localStorage.getItem(APP_KEYS.LANG) as Language) || 'tr';
  }

  static async syncLang(lang: Language): Promise<void> {
    localStorage.setItem(APP_KEYS.LANG, lang);
  }

  static async fetchAudioPrefs(): Promise<Record<string, AudioPreference>> {
    const data = localStorage.getItem(APP_KEYS.AUDIO_PREFS);
    try { return data ? JSON.parse(data) : {}; } catch { return {}; }
  }

  static async syncAudioPrefs(prefs: Record<string, AudioPreference>): Promise<void> {
    localStorage.setItem(APP_KEYS.AUDIO_PREFS, JSON.stringify(prefs));
  }

  static async resetDatabase(): Promise<void> {
    localStorage.clear();
    window.location.reload();
  }
}
