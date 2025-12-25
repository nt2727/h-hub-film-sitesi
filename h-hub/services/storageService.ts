
import { User, AudioPreference, Theme, Language } from '../types';

const KEYS = {
  USER: 'h-hub-user',
  MY_LIST: 'h-hub-mylist',
  THEME: 'h-hub-theme',
  LANG: 'h-hub-lang',
  AUDIO_PREFS: 'h-hub-audio-prefs'
};

// Simulate network delay for a more realistic backend experience
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export class StorageService {
  // User Management
  static async getUser(): Promise<User | null> {
    await delay(300);
    const data = localStorage.getItem(KEYS.USER);
    return data ? JSON.parse(data) : null;
  }

  static async setUser(user: User | null): Promise<void> {
    await delay(500); // Simulate API call
    if (user) {
      localStorage.setItem(KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.USER);
    }
  }

  // List Management
  static async getMyList(): Promise<string[]> {
    await delay(200);
    const data = localStorage.getItem(KEYS.MY_LIST);
    return data ? JSON.parse(data) : [];
  }

  static async setMyList(list: string[]): Promise<void> {
    await delay(400);
    localStorage.setItem(KEYS.MY_LIST, JSON.stringify(list));
  }

  // Preferences
  static async getTheme(): Promise<Theme> {
    return (localStorage.getItem(KEYS.THEME) as Theme) || 'dark';
  }

  static async setTheme(theme: Theme): Promise<void> {
    localStorage.setItem(KEYS.THEME, theme);
  }

  static async getLang(): Promise<Language> {
    return (localStorage.getItem(KEYS.LANG) as Language) || 'tr';
  }

  static async setLang(lang: Language): Promise<void> {
    localStorage.setItem(KEYS.LANG, lang);
  }

  static async getAudioPrefs(): Promise<Record<string, AudioPreference>> {
    const data = localStorage.getItem(KEYS.AUDIO_PREFS);
    return data ? JSON.parse(data) : {};
  }

  static async setAudioPrefs(prefs: Record<string, AudioPreference>): Promise<void> {
    await delay(200);
    localStorage.setItem(KEYS.AUDIO_PREFS, JSON.stringify(prefs));
  }

  static async clearAll(): Promise<void> {
    localStorage.clear();
    window.location.reload();
  }
}
