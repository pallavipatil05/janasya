import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'en' | 'hi' | 'kn';

interface AppState {
  language: Language;
  setLanguage: (lang: Language) => void;
  fontSize: 'normal' | 'large' | 'extra-large';
  setFontSize: (size: 'normal' | 'large' | 'extra-large') => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      fontSize: 'normal',
      setFontSize: (size) => set({ fontSize: size }),
      highContrast: false,
      setHighContrast: (enabled) => set({ highContrast: enabled }),
    }),
    {
      name: 'jansahay-settings',
    }
  )
);
