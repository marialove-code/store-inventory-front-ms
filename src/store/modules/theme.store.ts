import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PERSIST_KEYS } from '../persist/keys';

export type ThemeMode = 'light' | 'dark';

interface ThemeStoreState {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

export function applyThemeToDocument(mode: ThemeMode) {
  document.documentElement.setAttribute('data-theme', mode);
  document.documentElement.style.colorScheme = mode;
}

export function initThemeFromStorage() {
  try {
    const raw = localStorage.getItem(PERSIST_KEYS.THEME);
    if (!raw) return;
    const parsed = JSON.parse(raw) as { state?: { mode?: ThemeMode } };
    const mode = parsed?.state?.mode;
    if (mode === 'light' || mode === 'dark') {
      applyThemeToDocument(mode);
    }
  } catch {
    /* 忽略解析错误 */
  }
}

export const useThemeStore = create<ThemeStoreState>()(
  persist(
    (set, get) => ({
      mode: 'light',
      setMode: (mode) => {
        applyThemeToDocument(mode);
        set({ mode });
      },
      toggleMode: () => {
        const next = get().mode === 'light' ? 'dark' : 'light';
        applyThemeToDocument(next);
        set({ mode: next });
      },
    }),
    {
      name: PERSIST_KEYS.THEME,
      onRehydrateStorage: () => (state) => {
        if (state?.mode) applyThemeToDocument(state.mode);
      },
    }
  )
);

export default useThemeStore;
